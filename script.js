function formatKRW(value) {
  return value.toLocaleString("ko-KR", {
    maximumFractionDigits: 0
  }) + "원";
}

document.getElementById("simForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const currentBalance = Number(document.getElementById("currentBalance").value || 0);
  const monthlyContribution = Number(document.getElementById("monthlyContribution").value || 0);
  const annualReturn = Number(document.getElementById("annualReturn").value || 0);
  const years = Number(document.getElementById("years").value || 0);
  const targetAmountInput = document.getElementById("targetAmount").value;
  const targetAmount = targetAmountInput ? Number(targetAmountInput) : null;

  if (years <= 0 || annualReturn < 0) {
    alert("투자 기간과 수익률을 다시 확인해주세요.");
    return;
  }

  const months = years * 12;
  const monthlyRate = annualReturn / 100 / 12;

  let balance = currentBalance;
  const yearlyResults = [];

  for (let m = 1; m <= months; m++) {
    // 이자 반영
    balance = balance * (1 + monthlyRate);
    // 월 불입
    balance += monthlyContribution;

    if (m % 12 === 0) {
      const year = m / 12;
      yearlyResults.push({
        year,
        balance
      });
    }
  }

  // 결과 테이블 렌더링
  const tbody = document.getElementById("resultBody");
  tbody.innerHTML = "";
  yearlyResults.forEach(row => {
    const tr = document.createElement("tr");
    const tdYear = document.createElement("td");
    const tdBalance = document.createElement("td");

    tdYear.textContent = row.year + "년차";
    tdBalance.textContent = formatKRW(Math.round(row.balance));

    tr.appendChild(tdYear);
    tr.appendChild(tdBalance);
    tbody.appendChild(tr);
  });

  // 요약 영역
  const summary = document.getElementById("summary");
  const finalBalance = yearlyResults[yearlyResults.length - 1].balance;

  let html = `<div>투자 ${years}년 후 예상 잔고는 <strong>${formatKRW(Math.round(finalBalance))}</strong> 입니다.</div>`;

  if (targetAmount !== null && targetAmount > 0) {
    const diff = finalBalance - targetAmount;
    if (diff >= 0) {
      html += `<div><span class="ok">목표를 초과 달성</span>했습니다. (목표 대비 +${formatKRW(Math.round(diff))})</div>`;
    } else {
      html += `<div><span class="fail">목표에 아직 부족</span>합니다. (목표 대비 ${formatKRW(Math.round(diff))})</div>`;
    }
  }

  summary.innerHTML = html;
  summary.style.display = "block";
});
