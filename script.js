// Step 1: Get the canvas context
const ctx = document.getElementById('lbchart').getContext('2d');
ctx.canvas.height = 100;

// Step 2: Fetch the CSV data from your published link
fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vShO4EFboD7S9vT9aIC4VPG7H6aK_XBRIYEHvA8CZbfPs4GYI1xdCq2ASe--POXzxrMT9CGpd2lwBAO/pub?gid=736453454&single=true&output=csv')
  .then(response => response.text())
  .then(data => {
    // Step 3: Split the CSV data by lines
    const rows = data.split('\n');

    // Step 4: Prepare arrays for names and scores
    const names = [];
    const scores = [];

    // Step 5: Loop through rows, skip the header if it exists
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i].split(',');
      if (row.length >= 2) {
        names.push(row[0].trim());
        scores.push(parseFloat(row[1]));
      }
    }

    // Step 6: Update the chart with the fetched data
    const lbchart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: names,
        datasets: [{
          label: 'Scores',
          data: scores,
          backgroundColor: [
            '#a020f0', '#c77dff', '#9d4edd', '#7b2cbf', '#5a189a', '#3c096c', '#240046' // Colors per bar
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 10
            }
          },
          x: {
            ticks: {
              color: '#e0ccff'
            },
            grid: {
              color: 'rgba(255,255,255,0.05)'
            }
          }
        },
        plugins: {
          legend: {
            display: false
          },
          title: {
            display: true,
            text: 'Top Competitors',
            color: '#d580ff',
            font: {
              size: 20
            },
            padding: {
              bottom: 20
            }
          }
        }
      }
    });
    const tableBody = document.getElementById('rankTableBody');
    names.forEach((name, i) => {
      const row = document.createElement('tr');
      row.innerHTML = `<td>${i + 1}</td><td>${name}</td><td>${scores[i]}</td>`;
      tableBody.appendChild(row);
    });
  })
  .catch(error => {
    console.error('Error fetching or parsing data:', error);
  });
