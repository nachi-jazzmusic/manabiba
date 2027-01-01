/* 自宅テスト・計算10分の一覧。Claudeが毎月ここに足す(アプリ本体は触らない)。
 * calc:     id(重複しない) / week(第何週) / date(その週の日曜) / title / q(プリント) / a(答え・保護者用) / n(問題数)
 * check:    確かめ問題(ワークの×から作る)。id / date(入れた日) / sub(教科) / title / q(問題) / a(答え) / n(問題数) / min(めやすの分) / note(どんなプリントか1行)
 * hometest: id / no(第何回) / month(やる月) / title / q(問題) / a(答え・保護者用) / subs([教科,満点]) / min(分) */
window.MANABIBA_TESTS={
 calc:[
  {id:"calc-2026-12-06",week:1,date:"2026-12-06",title:"計算10分 第1週",q:"tests/calc/2026-12-06.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2026-12-13",week:2,date:"2026-12-13",title:"計算10分 第2週",q:"tests/calc/2026-12-13.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2026-12-20",week:3,date:"2026-12-20",title:"計算10分 第3週",q:"tests/calc/2026-12-20.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2026-12-27",week:4,date:"2026-12-27",title:"計算10分 第4週",q:"tests/calc/2026-12-27.pdf",a:"tests/calc/2026-12_answers.pdf",n:8},
  {id:"calc-2027-01-03",week:1,date:"2027-01-03",title:"計算10分 第1週(1月)",q:"tests/calc/2027-01-03.pdf",a:"tests/calc/2027-01_answers.pdf",n:12},
  {id:"calc-2027-01-10",week:2,date:"2027-01-10",title:"計算10分 第2週(1月)",q:"tests/calc/2027-01-10.pdf",a:"tests/calc/2027-01_answers.pdf",n:12},
  {id:"calc-2027-01-17",week:3,date:"2027-01-17",title:"計算10分 第3週(1月)",q:"tests/calc/2027-01-17.pdf",a:"tests/calc/2027-01_answers.pdf",n:12},
  {id:"calc-2027-01-31",week:4,date:"2027-01-31",title:"計算10分 第4週(1月)",q:"tests/calc/2027-01-31.pdf",a:"tests/calc/2027-01_answers.pdf",n:12}
 ],
 hometest:[
  {id:"ht-01",no:1,month:"2026-12",title:"自宅テスト 第1回(冬休み)",q:"tests/hometest/01_q.pdf",a:"tests/hometest/01_a.pdf",subs:[["数学",40],["国語",30],["英語",40]],min:50},
  {id:"ht-02",no:2,month:"2027-01",title:"自宅テスト 第2回(2/12実力テストの練習・1/24)",q:"tests/hometest/02_q.pdf",a:"tests/hometest/02_a.pdf",subs:[["数学",30],["理科",20],["社会",20],["英語",15],["国語",15]],min:50}
 ],
 check:[
  {id:"chk-sci-oto-1",date:"2026-12-31",sub:"理科",title:"音の世界 確かめ問題",q:"tests/check/sci-oto-1_q.pdf",a:"tests/check/sci-oto-1_a.pdf",n:9,min:10,note:"理科ワークp71〜75の×から作った問題です。"},
  {id:"chk-sci-oto-2",date:"2026-12-31",sub:"理科",title:"音 わからなかった4問",q:"tests/check/sci-oto-2_q.pdf",a:"tests/check/sci-oto-2_a.pdf",n:7,min:10,note:"1ページ目が考え方、2ページ目が同じ型の問題です。先に考え方を読んでから解きます。"}
 ]
};
