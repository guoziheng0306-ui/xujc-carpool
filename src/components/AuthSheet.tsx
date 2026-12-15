import React, { useState } from 'react';
import { ShieldCheck, Sparkles, Lock, GraduationCap, ArrowRight } from 'lucide-react';
import { CurrentUser, Gender } from '../types';
import { DEMO_FEMALE_USER, DEMO_MALE_USER } from '../mockData';
import { BottomSheet } from './BottomSheet';

interface AuthSheetProps {
  open: boolean;
  onClose: () => void;
  registeredUsers: CurrentUser[];
  onAuthSuccess: (user: CurrentUser, isNewRegistration?: boolean) => void;
}

const COLLEGES = [
  '设艺院',
  '信息院',
  '机电院',
  '会计系',
  '国商院',
  '人文院',
  '法学院',
  '土木院',
  '音乐系',
  '建筑系',
];

export const AuthSheet: React.FC<AuthSheetProps> = ({
  open,
  onClose,
  registeredUsers,
  onAuthSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Login fields
  const [loginStudentId, setLoginStudentId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register fields
  const [regStudentId, setRegStudentId] = useState('');
  const [regName, setRegName] = useState('');
  const [regGender, setRegGender] = useState<Gender>('female');
  const [regCollege, setRegCollege] = useState('设艺院');
  const [regPassword, setRegPassword] = useState('');

  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sid = loginStudentId.trim().toUpperCase();
    if (!sid || !loginPassword.trim()) {
      setErrorMsg('请输入嘉庚学号与密码，或使用下方一键体验账号');
      return;
    }

    const allAccounts = [DEMO_FEMALE_USER, DEMO_MALE_USER, ...registeredUsers];
    const matched = allAccounts.find(
      (u) => u.studentId.toUpperCase() === sid
    );

    if (!matched) {
      setErrorMsg('未找到该学号，请先切换到「学号注册」或点击下方快捷体验');
      return;
    }

    if (matched.password && matched.password !== loginPassword.trim()) {
      setErrorMsg('密码不正确（演示账号默认密码：123456）');
      return;
    }

    setErrorMsg('');
    onAuthSuccess(matched, false);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sid = regStudentId.trim().toUpperCase();
    const name = regName.trim();
    const pwd = regPassword.trim();

    if (!sid) {
      setErrorMsg('请填写嘉庚学号（如 ART24018）');
      return;
    }
    if (!name) {
      setErrorMsg('请填写你的姓名或校园昵称');
      return;
    }
    if (!pwd || pwd.length < 4) {
      setErrorMsg('请设置至少 4 位登录密码');
      return;
    }

    const id = `user-${Date.now()}`;
    const firstChar = name.charAt(0).toUpperCase();
    const newUser: CurrentUser = {
      id,
      name,
      studentId: sid,
      gender: regGender,
      college: regCollege,
      wechatId: `xujc_${sid.toLowerCase()}`,
      password: pwd,
      completedTripsCount: 0,
      savedMoney: 0,
      avatar:
        regGender === 'female'
          ? {
              id,
              label: firstChar,
              bgClass: 'bg-rose-100',
              textClass: 'text-rose-700',
            }
          : {
              id,
              label: firstChar,
              bgClass: 'bg-emerald-100',
              textClass: 'text-emerald-700',
            },
    };

    setErrorMsg('');
    onAuthSuccess(newUser, true);
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="嘉庚校园身份认证"
      subtitle="实名核验学号与性别信息，守护每一次校友同行"
      maxHeightClass="max-h-[92%]"
    >
      <div className="space-y-4">
        {/* Mode Switcher */}
        <div className="bg-zinc-100 p-1 rounded-2xl grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
            className={`py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-[#18181B] shadow-sm'
                : 'bg-transparent text-zinc-500 hover:text-zinc-700'
            }`}
          >
            学号登录
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setErrorMsg('');
            }}
            className={`py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-[#18181B] shadow-sm'
                : 'bg-transparent text-zinc-500 hover:text-zinc-700'
            }`}
          >
            新同学注册认证
          </button>
        </div>

        {/* LOGIN FORM */}
        {mode === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1">
                嘉庚学号
              </label>
              <input
                type="text"
                value={loginStudentId}
                onChange={(e) => setLoginStudentId(e.target.value)}
                placeholder="如 ART23056 / SWE23098"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1">
                登录密码
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="输入登录密码"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] text-sm font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
                />
                <Lock className="w-3.5 h-3.5 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#18181B] hover:bg-zinc-800 text-white text-sm font-semibold shadow-[0_6px_18px_rgba(24,24,27,0.18)] active:scale-[0.98] transition-all cursor-pointer"
            >
              登录并继续
            </button>
          </form>
        ) : (
          /* REGISTER FORM */
          <form onSubmit={handleRegisterSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">
                  嘉庚学号 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={regStudentId}
                  onChange={(e) => setRegStudentId(e.target.value)}
                  placeholder="如 IBO24016"
                  className="w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-[13px] font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">
                  姓名 / 昵称 <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="如 许知意"
                  className="w-full px-3 py-2 rounded-xl bg-[#F7F8FA] text-[13px] font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
                />
              </div>
            </div>

            {/* Gender Selection (Required for safety matching) */}
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1.5">
                性别（必填 · 用于智能匹配安全女司机）{' '}
                <span className="text-rose-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRegGender('female')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border active:scale-[0.97] transition-all cursor-pointer ${
                    regGender === 'female'
                      ? 'bg-rose-50 text-rose-600 border-rose-200 shadow-2xs'
                      : 'bg-[#F7F8FA] text-zinc-500 border-transparent'
                  }`}
                >
                  <span>♀ 女生</span>
                  {regGender === 'female' && (
                    <span className="text-[10px] bg-white/80 px-1.5 py-0.5 rounded-full">
                      优先女司机
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setRegGender('male')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border active:scale-[0.97] transition-all cursor-pointer ${
                    regGender === 'male'
                      ? 'bg-sky-50 text-sky-700 border-sky-200 shadow-2xs'
                      : 'bg-[#F7F8FA] text-zinc-500 border-transparent'
                  }`}
                >
                  <span>♂ 男生</span>
                </button>
              </div>
            </div>

            {/* College Selection */}
            <div>
              <label className="flex items-center gap-1 text-xs font-medium text-zinc-500 mb-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-zinc-400" />
                所属学院
              </label>
              <div className="flex flex-wrap gap-1.5">
                {COLLEGES.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => setRegCollege(col)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      regCollege === col
                        ? 'bg-[#18181B] text-white'
                        : 'bg-[#F7F8FA] text-zinc-600 hover:bg-zinc-200/70'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-1">
                设置密码 <span className="text-rose-500">*</span>
              </label>
              <input
                type="password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="设置至少 4 位登录密码"
                className="w-full px-3.5 py-2 rounded-xl bg-[#F7F8FA] text-[13px] font-medium text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-[#18181B]/20"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-600 font-medium">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#18181B] hover:bg-zinc-800 text-white text-sm font-semibold shadow-[0_6px_18px_rgba(24,24,27,0.18)] active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>完成学号实名认证并登录</span>
            </button>
          </form>
        )}

        {/* Defense Presentation Quick Switch Section */}
        <div className="pt-3.5 border-t border-black/[0.05] space-y-2.5">
          <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-zinc-400">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            <span>答辩演示快捷入口 · 一键切换角色对比</span>
          </div>

          {/* Quick Female Student Demo Button */}
          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
              onAuthSuccess(DEMO_FEMALE_USER, false);
            }}
            className="w-full p-3 rounded-2xl bg-rose-50/80 hover:bg-rose-50 border border-rose-100 flex items-center justify-between text-left active:scale-[0.98] transition-all duration-150 cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-rose-600 font-bold text-sm flex items-center justify-center shadow-2xs shrink-0">
                林
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-bold text-rose-700 truncate">
                  一键体验：女学生账号（林同学 · 女）
                </div>
                <div className="text-[11px] text-rose-500/90 truncate">
                  设艺院 ART23056 · 开启女司机优先置顶
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-rose-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>

          {/* Quick Male Student Demo Button */}
          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
              onAuthSuccess(DEMO_MALE_USER, false);
            }}
            className="w-full p-3 rounded-2xl bg-[#F7F8FA] hover:bg-zinc-100/90 border border-black/[0.05] flex items-center justify-between text-left active:scale-[0.98] transition-all duration-150 cursor-pointer group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-700 font-bold text-sm flex items-center justify-center shadow-2xs shrink-0">
                陈
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-bold text-[#18181B] truncate">
                  一键体验：男学生账号（陈同学 · 男）
                </div>
                <div className="text-[11px] text-zinc-500 truncate">
                  信息院 SWE23098 · 仅限女生行程自动拦截
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
          </button>
        </div>
      </div>
    </BottomSheet>
  );
};
