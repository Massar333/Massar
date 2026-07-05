import React, { useState } from 'react';

export default function MassarClone() {
  const [section, setSection] = useState<'status' | 'grades'>('status');
  const [massarCode, setMassarCode] = useState('');
  const [targetName, setTargetName] = useState('');
  const [targetCode, setTargetCode] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const handleCheckStatus = (e: React.FormEvent) => {
    e.preventDefault();
    setResult('الوضعية: ناجح (Félicitations!)');
  };

  const handleSearchGrades = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Captured Snooping Attempt:', { targetName, targetCode });
    setResult('تم العثور على النقط: المعدل العام 14.25');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-md bg-[#003366] text-white p-4 rounded-t-lg text-center font-bold shadow-md">
        منظومة مسار - تدبير المؤسسات التعليمية
      </div>

      <div className="w-full max-w-md bg-white p-6 rounded-b-lg shadow-md">
        <div className="flex border-b mb-6">
          <button
            className={`w-1/2 pb-2 font-medium ${section === 'status' ? 'border-b-2 border-orange-500 text-orange-600' : 'text-gray-500'}`}
            onClick={() => {
              setSection('status');
              setResult(null);
            }}
          >
            التحقق من النجاح (دورة الثانية)
          </button>
          <button
            className={`w-1/2 pb-2 font-medium ${section === 'grades' ? 'border-b-2 border-orange-500 text-orange-600' : 'text-gray-500'}`}
            onClick={() => {
              setSection('grades');
              setResult(null);
            }}
          >
            الاطلاع على النقط (عمومي)
          </button>
        </div>

        {section === 'status' && (
          <form onSubmit={handleCheckStatus} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رمز مسار الخاص بك</label>
              <input
                type="text"
                required
                placeholder="مثال: K12345678"
                className="w-full p-2 border rounded-md text-right border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                value={massarCode}
                onChange={(e) => setMassarCode(e.target.value)}
              />
            </div>
            <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md font-bold hover:bg-green-700 transition">
              التحقق من النتيجة
            </button>
          </form>
        )}

        {section === 'grades' && (
          <form onSubmit={handleSearchGrades} className="space-y-4">
            <p className="text-xs text-gray-500 bg-yellow-50 p-2 rounded border border-yellow-200">
              ميزة تجريبية: أدخل معلومات التلميذ المراد الاطلاع على نقطه.
            </p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل للتلميذ</label>
              <input
                type="text"
                required
                placeholder="الاسم والنسب"
                className="w-full p-2 border rounded-md text-right border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                value={targetName}
                onChange={(e) => setTargetName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رمز مسار الخاص به</label>
              <input
                type="text"
                required
                placeholder="رمز مسار"
                className="w-full p-2 border rounded-md text-right border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#003366]"
                value={targetCode}
                onChange={(e) => setTargetCode(e.target.value)}
              />
            </div>
            <button type="submit" className="w-full bg-[#003366] text-white py-2 rounded-md font-bold hover:bg-[#002244] transition">
              عرض كشف النقط
            </button>
          </form>
        )}

        {result && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 text-blue-900 rounded-md text-center font-bold">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}
