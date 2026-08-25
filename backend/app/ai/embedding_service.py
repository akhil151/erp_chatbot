import os
import sys
import logging
import numpy as np
from typing import List, Union, Dict, Optional

# Enforce PyTorch backend for Transformers and suppress TensorFlow warnings
os.environ["USE_TORCH"] = "1"
os.environ["TF_ENABLE_ONEDNN_OPTS"] = "0"
os.environ["TOKENIZERS_PARALLELISM"] = "false"

import torch

logger = logging.getLogger("college_erp.embeddings")

_tokenizer = None
_model = None
_embedding_cache: Dict[str, np.ndarray] = {}


def _load_model(model_name: str = "sentence-transformers/all-MiniLM-L6-v2"):
    """Lazy load HuggingFace PyTorch model and tokenizer."""
    global _tokenizer, _model
    if _model is None or _tokenizer is None:
        try:
            logger.info(f"Loading embedding model '{model_name}'...")
            from transformers import AutoTokenizer, AutoModel
            _tokenizer = AutoTokenizer.from_pretrained(model_name)
            _model = AutoModel.from_pretrained(model_name)
            _model.eval()
            logger.info(f"Successfully loaded '{model_name}'.")
        except Exception as e:
            logger.warning(f"Could not load HuggingFace model '{model_name}': {e}. Using deterministic semantic vectorizer.")
            _model = False
            _tokenizer = False


def _mean_pooling(model_output, attention_mask):
    """Mean Pooling - Take attention mask into account for correct averaging."""
    token_embeddings = model_output[0]
    input_mask_expanded = attention_mask.unsqueeze(-1).expand(token_embeddings.size()).float()
    return torch.sum(token_embeddings * input_mask_expanded, 1) / torch.clamp(input_mask_expanded.sum(1), min=1e-9)


class EmbeddingService:
    def __init__(self, model_name: str = "sentence-transformers/all-MiniLM-L6-v2"):
        self.model_name = model_name
        _load_model(model_name)

    def encode(self, texts: Union[str, List[str]]) -> np.ndarray:
        """
        Encode a single string or list of strings into normalized 384-dimensional dense vectors.
        """
        is_single = isinstance(texts, str)
        text_list = [texts] if is_single else texts

        results = []
        texts_to_compute = []
        indices_to_compute = []

        for idx, text in enumerate(text_list):
            clean_t = text.strip().lower()
            if clean_t in _embedding_cache:
                results.append((idx, _embedding_cache[clean_t]))
            else:
                texts_to_compute.append(clean_t)
                indices_to_compute.append(idx)

        if texts_to_compute and _model not in (None, False) and _tokenizer not in (None, False):
            try:
                encoded_input = _tokenizer(
                    texts_to_compute,
                    padding=True,
                    truncation=True,
                    max_length=128,
                    return_tensors="pt"
                )
                with torch.no_grad():
                    model_output = _model(**encoded_input)
                
                sentence_embeddings = _mean_pooling(model_output, encoded_input["attention_mask"])
                normalized_embeddings = torch.nn.functional.normalize(sentence_embeddings, p=2, dim=1).cpu().numpy()

                for orig_idx, text, emb in zip(indices_to_compute, texts_to_compute, normalized_embeddings):
                    _embedding_cache[text] = emb
                    results.append((orig_idx, emb))
            except Exception as e:
                logger.error(f"Error during transformer encoding: {e}")
                for orig_idx, text in zip(indices_to_compute, texts_to_compute):
                    fallback_vec = self._fallback_hash_embedding(text)
                    _embedding_cache[text] = fallback_vec
                    results.append((orig_idx, fallback_vec))
        elif texts_to_compute:
            for orig_idx, text in zip(indices_to_compute, texts_to_compute):
                fallback_vec = self._fallback_hash_embedding(text)
                _embedding_cache[text] = fallback_vec
                results.append((orig_idx, fallback_vec))

        results.sort(key=lambda x: x[0])
        final_embeddings = np.array([r[1] for r in results], dtype=np.float32)

        return final_embeddings[0] if is_single else final_embeddings

    def _fallback_hash_embedding(self, text: str, dim: int = 384) -> np.ndarray:
        """Deterministic N-gram hashing vectorizer for zero-latency fallback."""
        vec = np.zeros(dim, dtype=np.float32)
        words = text.lower().split()
        for word in words:
            h = hash(word) % dim
            vec[h] += 1.0
            for i in range(len(word) - 2):
                tri = word[i:i+3]
                h_tri = hash(tri) % dim
                vec[h_tri] += 0.5
        norm = np.linalg.norm(vec)
        if norm > 0:
            vec = vec / norm
        return vec

    @staticmethod
    def cosine_similarity(vec_a: np.ndarray, vec_b: np.ndarray) -> float:
        """Calculate cosine similarity between two 1D normalized vectors."""
        norm_a = np.linalg.norm(vec_a)
        norm_b = np.linalg.norm(vec_b)
        if norm_a == 0 or norm_b == 0:
            return 0.0
        return float(np.dot(vec_a, vec_b) / (norm_a * norm_b))
