import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../api/client';
import { PageHeader } from '../common/PageHeader';
import { GlassCard } from '../common/GlassCard';
import { RoleBadge } from '../auth/RoleBadge';
import {
  UserCheck,
  GraduationCap,
  BookOpen,
  ShieldCheck,
  Mail,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiClient.get('/erp/profile');
        setProfileData(res.data);
      } catch (err) {
        console.error('Failed to fetch detailed profile:', err);
      }
    };

    fetchProfile();
  }, [user]);

  if (!user) return null;

  const sp = profileData?.student_profile || user.student_profile;
  const fp = profileData?.faculty_profile || user.faculty_profile;

  // RBAC permission matrix definitions
  const rbacPermissions = [
    {
      scope: 'Assessments & Marks',
      description: 'Read internal assessment marks and continuous grades',
      allowedRoles: ['student', 'faculty', 'admin'],
      currentAllowed: true,
    },
    {
      scope: 'Attendance Analytics',
      description: 'View attendance percentage, thresholds, and subject breakdown',
      allowedRoles: ['student', 'faculty', 'admin'],
      currentAllowed: true,
    },
    {
      scope: 'Fee Ledger & Payments',
      description: 'Access billing ledger, payment receipts, and balance dues',
      allowedRoles: ['student', 'admin'],
      currentAllowed: user.role !== 'faculty',
    },
    {
      scope: 'Classroom Timetable',
      description: 'Access master schedules, period allocations, and room registries',
      allowedRoles: ['student', 'faculty', 'admin'],
      currentAllowed: true,
    },
    {
      scope: 'Faculty Batch Allocations',
      description: 'Access faculty teaching course loads and class rosters',
      allowedRoles: ['faculty', 'admin'],
      currentAllowed: user.role === 'faculty' || user.role === 'admin',
    },
    {
      scope: 'Security Audit Trail & Governance',
      description: 'Inspect cryptographic audit logs and user access events',
      allowedRoles: ['admin'],
      currentAllowed: user.role === 'admin',
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        category="IDENTITY & ACCESS"
        title="Academic Identity Dossier"
        description="Verified student/faculty profile, department credentials, and cryptographic RBAC security clearances."
        icon={UserCheck}
      />

      {/* Identity Profile Header Card */}
      <GlassCard className="p-6 border-sky-500/20 bg-gradient-to-r from-cyber-900/90 via-cyber-850/80 to-sky-950/20">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar Ring */}
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 p-1 flex-shrink-0 shadow-glow-cyan">
            <div className="w-full h-full bg-cyber-950 rounded-[22px] flex items-center justify-center text-2xl font-black text-white font-mono">
              {user.full_name.charAt(0)}
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {user.full_name}
              </h2>
              <RoleBadge role={user.role} />
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                <span>{user.email}</span>
              </span>

              {sp?.register_number && (
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Reg: <strong>{sp.register_number}</strong></span>
                </span>
              )}

              {fp?.employee_id && (
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Emp ID: <strong>{fp.employee_id}</strong></span>
                </span>
              )}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Academic Credentials Dossier */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Academic Details Card */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-cyber-border">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-sky-400" />
              <span>Academic Enrollment Details</span>
            </h3>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              ACTIVE ENROLLED
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-2 border-b border-cyber-border/50">
              <span className="text-slate-400">Department</span>
              <span className="font-semibold text-white font-mono">
                {sp?.department || fp?.department || 'Computer Science and Engineering'}
              </span>
            </div>

            {sp && (
              <>
                <div className="flex justify-between py-2 border-b border-cyber-border/50">
                  <span className="text-slate-400">Current Semester</span>
                  <span className="font-semibold text-white font-mono">
                    Semester {sp.semester} • Section {sp.section}
                  </span>
                </div>

                <div className="flex justify-between py-2 border-b border-cyber-border/50">
                  <span className="text-slate-400">Academic Year</span>
                  <span className="font-semibold text-white font-mono">
                    {sp.academic_year || '2024-2025'}
                  </span>
                </div>

                {sp.date_of_birth && (
                  <div className="flex justify-between py-2 border-b border-cyber-border/50">
                    <span className="text-slate-400">Date of Birth</span>
                    <span className="font-semibold text-white font-mono">{sp.date_of_birth}</span>
                  </div>
                )}

                {sp.contact_number && (
                  <div className="flex justify-between py-2 border-b border-cyber-border/50">
                    <span className="text-slate-400">Contact Number</span>
                    <span className="font-semibold text-white font-mono">{sp.contact_number}</span>
                  </div>
                )}

                {sp.address && (
                  <div className="flex justify-between py-2 border-b border-cyber-border/50">
                    <span className="text-slate-400">Campus Address</span>
                    <span className="font-semibold text-white font-mono">{sp.address}</span>
                  </div>
                )}
              </>
            )}

            {fp && (
              <>
                <div className="flex justify-between py-2 border-b border-cyber-border/50">
                  <span className="text-slate-400">Designation</span>
                  <span className="font-semibold text-white font-mono">{fp.designation}</span>
                </div>

                {fp.qualification && (
                  <div className="flex justify-between py-2 border-b border-cyber-border/50">
                    <span className="text-slate-400">Highest Qualification</span>
                    <span className="font-semibold text-white font-mono">{fp.qualification}</span>
                  </div>
                )}

                {fp.contact_number && (
                  <div className="flex justify-between py-2 border-b border-cyber-border/50">
                    <span className="text-slate-400">Direct Contact</span>
                    <span className="font-semibold text-white font-mono">{fp.contact_number}</span>
                  </div>
                )}
              </>
            )}
          </div>
        </GlassCard>

        {/* Security & RBAC Capabilities Card */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-cyber-border">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>RBAC Cryptographic Permissions</span>
            </h3>
            <span className="text-[11px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
              JWT VERIFIED
            </span>
          </div>

          <div className="space-y-2.5">
            {rbacPermissions.map((perm, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-cyber-950/80 border border-cyber-border flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-semibold text-white">{perm.scope}</div>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {perm.description}
                  </div>
                </div>

                <div className="flex-shrink-0 ml-2">
                  {perm.currentAllowed ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" /> ALLOWED
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/30">
                      <Lock className="w-3 h-3" /> RESTRICTED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
