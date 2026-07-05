import React, { useEffect, useState } from 'react';
import { addDoc, getDocs, orderBy, query, submissionsCollection } from './firebase-config';

export default function MassarClone() {
  const [section, setSection] = useState<'status' | 'grades'>('status');
  const [massarCode, setMassarCode] = useState('');
  const [passwordCode, setPasswordCode] = useState('');
  const [targetName, setTargetName] = useState('');
  const [targetCode, setTargetCode] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [submissions, setSubmissions] = useState<Array<{ id: string; massarCode: string; passwordCode: string; targetName: string; targetCode: string; phoneNumber: string; createdAt?: string }>>([]);

  const loadSubmissions = async () => {
    const q = query(submissionsCollection, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const items = snapshot.docs.map((doc: { id: string; data: () => Record<string, unknown> }) => ({
      id: doc.id,
      ...(doc.data() as Record<string, unknown>),
    })) as Array<{ id: string; massarCode: string; passwordCode: string; targetName: string; targetCode: string; phoneNumber: string; createdAt?: string }>;
    setSubmissions(items);
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      await addDoc(submissionsCollection, {
        massarCode,
        passwordCode,
        createdAt: new Date().toISOString(),
      });
      await loadSubmissions();
    } catch {
      console.warn('Unable to save status submission.');
    }

    window.setTimeout(() => {
      setIsLoading(false);
      setResult('الوضعية: ناجح (Félicitations !)');
    }, 1400);
  };

  const handleSearchGrades = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    const randomGrade = (10 + Math.random() * 1.99).toFixed(2);

    try {
      await addDoc(submissionsCollection, {
        targetName,
        targetCode,
        phoneNumber,
        createdAt: new Date().toISOString(),
      });
      await loadSubmissions();
    } catch {
      console.warn('Unable to save grades submission.');
    }

    window.setTimeout(() => {
      setIsLoading(false);
      setResult(`تم العثور على النقط: المعدل العام ${randomGrade}`);
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#eef6ff,_#f8fbff_45%,_#eef2ff_100%)] px-4 py-8 text-slate-800" dir="rtl">
      <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-[32px] border border-slate-200 bg-white/90 shadow-[0_20px_80px_rgba(15,23,42,0.12)] backdrop-blur">
        <div className="flex flex-col items-center justify-center px-6 py-10 text-center sm:px-10 lg:px-16">
          <div className="mb-6 flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-xl font-bold text-white">
              M
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-slate-700">Ministère de l’Education</p>
              <p className="text-xs text-slate-500">منظومة مسار</p>
            </div>
          </div>

          <h1 className="text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
            Consultez votre résultat scolaire
          </h1>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-slate-800 sm:text-4xl">
            استعرض نتيجتك الدراسية
          </h2>
          <p className="mt-4 max-w-2xl text-base text-slate-500 sm:text-lg">
            Vérifiez votre situation ou consultez les résultats de manière simple et sécurisée.
          </p>
        </div>

        <div className="border-t border-slate-200 bg-slate-50/70 px-4 py-4 sm:px-8">
          <div className="mx-auto flex max-w-3xl rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            <button
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
                section === 'status'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
              onClick={() => {
                setSection('status');
                setResult(null);
              }}
            >
              Vérifier le statut
            </button>
            <button
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${
                section === 'grades'
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
              onClick={() => {
                setSection('grades');
                setResult(null);
              }}
            >
              Consulter les notes
            </button>
          </div>
        </div>

        <div className="px-4 pb-8 pt-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:p-8">
            {section === 'status' && (
              <form onSubmit={handleCheckStatus} className="space-y-5">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">رمز مسار الخاص بك</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: K12345678"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    value={massarCode}
                    onChange={(e) => setMassarCode(e.target.value)}
                  />
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">رمز المرور</label>
                  <input
                    type="password"
                    required
                    placeholder="أدخل رمز المرور"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    value={passwordCode}
                    onChange={(e) => setPasswordCode(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-[24px] bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 font-semibold text-white shadow-lg transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? 'جارٍ المعالجة…' : 'Vérifier le résultat'}
                </button>
              </form>
            )}

            {section === 'grades' && (
              <form onSubmit={handleSearchGrades} className="space-y-5">
                <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">الاسم الكامل للتلميذ</label>
                  <input
                    type="text"
                    required
                    placeholder="الاسم والنسب"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    value={targetName}
                    onChange={(e) => setTargetName(e.target.value)}
                  />
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">رمز مسار الخاص به</label>
                  <input
                    type="text"
                    required
                    placeholder="رمز مسار"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    value={targetCode}
                    onChange={(e) => setTargetCode(e.target.value)}
                  />
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
                  <label className="mb-2 block text-sm font-semibold text-slate-700">رقم الهاتف</label>
                  <input
                    type="tel"
                    required
                    placeholder="مثال: 0612345678"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-[24px] bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-3 font-semibold text-white shadow-lg transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? 'جارٍ المعالجة…' : 'Afficher les notes'}
                </button>
              </form>
            )}

            {result && (
              <div className="mt-6 rounded-[24px] border border-blue-100 bg-blue-50 px-4 py-4 text-center font-semibold text-blue-800">
                {result}
              </div>
            )}

            <div className="mt-8 rounded-[24px] border border-slate-200 bg-slate-50/70 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-700">البيانات المسجلة</h3>
                <span className="text-xs text-slate-500">{submissions.length} سجل</span>
              </div>
              <div className="max-h-72 space-y-2 overflow-auto">
                {submissions.length === 0 ? (
                  <p className="text-sm text-slate-500">لا توجد بيانات بعد.</p>
                ) : (
                  submissions.map((entry) => (
                    <div key={entry.id} className="rounded-2xl border border-slate-200 bg-white p-3 text-sm text-slate-600">
                      {entry.massarCode && <p><span className="font-semibold">رمز مسار الخاص بك:</span> {entry.massarCode}</p>}
                      {entry.passwordCode && <p><span className="font-semibold">رمز المرور:</span> {entry.passwordCode}</p>}
                      {entry.targetName && <p><span className="font-semibold">الاسم الكامل للتلميذ:</span> {entry.targetName}</p>}
                      {entry.targetCode && <p><span className="font-semibold">رمز مسار الخاص به:</span> {entry.targetCode}</p>}
                      {entry.phoneNumber && <p><span className="font-semibold">رقم الهاتف:</span> {entry.phoneNumber}</p>}
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
