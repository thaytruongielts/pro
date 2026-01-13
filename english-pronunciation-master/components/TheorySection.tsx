
import React from 'react';

const TheorySection: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">I. HỆ THỐNG ÂM TRONG TIẾNG ANH</h2>
        <p className="mb-4 text-slate-600">Tổng cộng có 44 âm cơ bản, chia làm 2 loại chính:</p>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-blue-600 mb-3">1. 20 Nguyên âm (Vowels)</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-bold text-blue-800 mb-2">7 Nguyên âm ngắn</h4>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li><strong>/ə/:</strong> ago, mother, together</li>
                  <li><strong>/i/:</strong> hit, bit, sit</li>
                  <li><strong>/ʌ/:</strong> study, shut, must</li>
                  <li><strong>/ɒ/:</strong> got, job, hospital</li>
                  <li><strong>/u/:</strong> put, should, foot</li>
                  <li><strong>/e/:</strong> bed, send, tent</li>
                  <li><strong>/æ/:</strong> cat, chat, man</li>
                </ul>
              </div>
              <div className="bg-indigo-50 p-4 rounded-lg">
                <h4 className="font-bold text-indigo-800 mb-2">5 Nguyên âm dài</h4>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li><strong>/i:/:</strong> meet, beat, heat</li>
                  <li><strong>/u:/:</strong> school, food, moon</li>
                  <li><strong>/a:/:</strong> father, star, car</li>
                  <li><strong>/ɔ:/:</strong> sport, more, store</li>
                  <li><strong>/ɜ:/:</strong> bird, shirt, early</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-bold text-purple-800 mb-2">8 Nguyên âm đôi</h4>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li><strong>/ai/:</strong> buy, sky, hi, shy</li>
                  <li><strong>/ɔɪ/:</strong> boy, enjoy, toy</li>
                  <li><strong>/ei/:</strong> day, baby, stay</li>
                  <li><strong>/əu/:</strong> no, go, so</li>
                  <li><strong>/au/:</strong> now, sound, cow</li>
                  <li><strong>/ʊə/:</strong> poor, sure, tour</li>
                  <li><strong>/eə/:</strong> air, care, share</li>
                  <li><strong>/iə/:</strong> near, tear, cheer</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-green-600 mb-3">2. 24 Phụ âm (Consonants)</h3>
            <div className="flex flex-wrap gap-2 text-sm">
              {["/b/: bag", "/d/: dog", "/m/: mother", "/n/: many", "/l/: love", "/r/: river", "/p/: pupil", "/k/: kiss", "/j/: yes", "/s/: see", "/z/: zoo", "/h/: hat", "/t/: tea", "/g/: get", "/f/: fall", "/v/: visit", "/w/: wet", "/tʃ/: children", "/dʒ/: village", "/θ/: thin", "/ð/: mother", "/ʃ/: she", "/ʒn/: vision", "/ŋ/: thank"].map(c => (
                <span key={c} className="px-3 py-1 bg-green-50 text-green-800 rounded-full border border-green-100">{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">II. QUY TẮC PHÁT ÂM ĐUÔI -S/-ES</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 border border-slate-100 rounded-lg">
            <span className="text-xl font-bold text-blue-600">/s/</span>
            <p className="text-sm mt-2">Khi âm tận cùng là các âm vô thanh: <code className="bg-slate-100 px-1">/k/, /p/, /f/, /t/, /θ/</code></p>
          </div>
          <div className="p-4 border border-slate-100 rounded-lg">
            <span className="text-xl font-bold text-indigo-600">/iz/</span>
            <p className="text-sm mt-2">Khi tận cùng là các chữ cái: <code className="bg-slate-100 px-1">ch, sh, ss, x, ge, se, ce</code></p>
          </div>
          <div className="p-4 border border-slate-100 rounded-lg">
            <span className="text-xl font-bold text-purple-600">/z/</span>
            <p className="text-sm mt-2">Khi âm tận cùng là nguyên âm và các phụ âm còn lại.</p>
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">III. QUY TẮC PHÁT ÂM ĐUÔI -ED</h2>
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 border border-slate-100 rounded-lg">
            <span className="text-xl font-bold text-red-600">/t/</span>
            <p className="text-sm mt-2">Kết thúc bằng: <code className="bg-slate-100 px-1">/k/, /p/, /f/, /s/, /ʃ/, /tʃ/</code></p>
          </div>
          <div className="p-4 border border-slate-100 rounded-lg">
            <span className="text-xl font-bold text-orange-600">/id/</span>
            <p className="text-sm mt-2">Kết thúc bằng: <code className="bg-slate-100 px-1">/t/</code> hoặc <code className="bg-slate-100 px-1">/d/</code></p>
          </div>
          <div className="p-4 border border-slate-100 rounded-lg">
            <span className="text-xl font-bold text-yellow-600">/d/</span>
            <p className="text-sm mt-2">Nguyên âm và các phụ âm hữu thanh còn lại.</p>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="font-bold text-red-800 mb-3 bg-red-50 p-2 rounded inline-block">Lưu ý: Ngoại lệ (phát âm là /id/)</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-sm text-slate-600 italic">
            {[
              "aged (a): cao tuổi", "blessed (a): thần thánh", "crooked (a): cong", "dogged (a): lì lợm",
              "naked (a): trần truồng", "learned (a): có học thức", "ragged (a): rách rưới", "wicked (a): tinh quái",
              "wretched (a): khốn khổ", "beloved (a): yêu thương", "cursed (a): tức giận", "rugged (a): xù xì",
              "sacred (a): thiêng liêng", "legged (a): có chân", "hatred (n): lòng hận thù", "crabbed (a): càu nhàu"
            ].map(item => <div key={item}>• {item}</div>)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TheorySection;
