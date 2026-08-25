class ERPException(Exception):
    """Base exception for ERP application errors."""
    def __init__(self, message: str, code: str = "ERP_ERROR"):
        self.message = message
        self.code = code
        super().__init__(message)


class UnauthorizedAccessException(ERPException):
    """Raised when a user attempts to access an ERP resource without permission."""
    def __init__(self, message: str = "You are not authorized to view or access this information."):
        super().__init__(message, code="UNAUTHORIZED_ACCESS")


class ResourceNotFoundException(ERPException):
    """Raised when the requested ERP data is not found."""
    def __init__(self, message: str = "The requested information could not be found in the ERP database."):
        super().__init__(message, code="RESOURCE_NOT_FOUND")


class AmbiguousQueryException(ERPException):
    """Raised when a query lacks required parameters or has multiple interpretations."""
    def __init__(self, message: str, missing_entities: list = None):
        self.missing_entities = missing_entities or []
        super().__init__(message, code="AMBIGUOUS_QUERY")


class IntentNotRecognizedException(ERPException):
    """Raised when user message intent cannot be determined with sufficient confidence."""
    def __init__(self, message: str = "I couldn't quite understand your request. Could you rephrase it?"):
        super().__init__(message, code="INTENT_NOT_RECOGNIZED")
