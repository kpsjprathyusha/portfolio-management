// investment-charts.js content will be added here
// =================== PIE CHART FOR GOLD ===================
function renderGoldPieChart(ctx) {
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['LC', 'MC', 'SC'],
      datasets: [{
        data: [30, 40, 30],
        backgroundColor: ['#FFD700', '#DAA520', '#FFF8DC']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// =================== LINE CHART FOR GOLD ===================
function renderGoldLineChart(ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [{
        label: 'Gold Returns',
        data: [5, 6, 7, 8, 10],
        borderColor: '#FFD700',
        backgroundColor: 'rgba(255, 215, 0, 0.2)'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, position: 'top' } }
    }
  });
}

// =================== PIE CHART FOR EQUITY ===================
function renderEquityPieChart(ctx) {
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['LC', 'MC', 'SC'],
      datasets: [{
        data: [25, 50, 25],
        backgroundColor: ['#ADD8E6', '#87CEEB', '#4682B4']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// =================== LINE CHART FOR EQUITY ===================
function renderEquityLineChart(ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [{
        label: 'Equity Returns',
        data: [4, 5, 6, 8, 9],
        borderColor: '#4682B4',
        backgroundColor: 'rgba(70, 130, 180, 0.2)'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, position: 'top' } }
    }
  });
}

// =================== PIE CHART FOR REAL ESTATE ===================
function renderRealEstatePieChart(ctx) {
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['LC', 'MC', 'SC'],
      datasets: [{
        data: [20, 50, 30],
        backgroundColor: ['#FFB6C1', '#FFC0CB', '#FFA07A']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// =================== LINE CHART FOR REAL ESTATE ===================
function renderRealEstateLineChart(ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [{
        label: 'Real Estate Returns',
        data: [3, 4, 6, 7, 8],
        borderColor: '#FFA07A',
        backgroundColor: 'rgba(255, 160, 122, 0.2)'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, position: 'top' } }
    }
  });
}

// =================== PIE CHART FOR MUTUAL FUNDS ===================
function renderMutualFundsPieChart(ctx) {
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['LC', 'MC', 'SC'],
      datasets: [{
        data: [35, 35, 30],
        backgroundColor: ['#A5D8FF', '#87CEFA', '#B0E0E6']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// =================== LINE CHART FOR MUTUAL FUNDS ===================
function renderMutualFundsLineChart(ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [{
        label: 'Mutual Funds Returns',
        data: [7, 8, 9, 10, 12],
        borderColor: '#87CEFA',
        backgroundColor: 'rgba(173, 216, 230, 0.2)'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, position: 'top' } }
    }
  });
}

// =================== PIE CHART FOR INTERNATIONAL ===================
function renderInternationalPieChart(ctx) {
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['LC', 'MC', 'SC'],
      datasets: [{
        data: [25, 40, 35],
        backgroundColor: ['#E0D7FF', '#D8BFD8', '#DDA0DD']
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } }
    }
  });
}

// =================== LINE CHART FOR INTERNATIONAL ===================
function renderInternationalLineChart(ctx) {
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
      datasets: [{
        label: 'International Returns',
        data: [4, 6, 5, 8, 7],
        borderColor: '#DDA0DD',
        backgroundColor: 'rgba(221, 160, 221, 0.2)'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: true, position: 'top' } }
    }
  });
}
