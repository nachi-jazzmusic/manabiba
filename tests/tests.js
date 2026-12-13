/* 自宅テスト・計算10分の一覧。Claudeが毎月ここに足す(アプリ本体は触らない)。
 * calc:     id(重複しない) / week(第何週) / date(その週の日曜) / title / q(プリント) / a(答え・保護者用) / n(問題数)
 * hometest: id / no(第何回) / month(やる月) / title / q(問題) / a(答え・保護者用) / subs([教科,満点]) / min(分) */
window.MANABIBA_TESTS={
 calc:[
  {id:"calc-2026-12-06",week:1,date:"2026-12-06",title:"計算10分 第1週",q:"tests/calc/2026-12-06.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2026-12-13",week:2,date:"2026-12-13",title:"計算10分 第2週",q:"tests/calc/2026-12-13.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2026-12-20",week:3,date:"2026-12-20",title:"計算10分 第3週",q:"tests/calc/2026-12-20.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2026-12-27",week:4,date:"2026-12-27",title:"計算10分 第4週",q:"tests/calc/2026-12-27.pdf",a:"tests/calc/2026-12_answers.pdf",n:8}
 ],
 hometest:[
  {id:"ht-01",no:1,month:"2026-12",title:"自宅テスト 第1回(冬休み)",q:"tests/hometest/01_q.pdf",a:"tests/hometest/01_a.pdf",subs:[["数学",40],["国語",30],["英語",40]],min:50}
 ]
};
