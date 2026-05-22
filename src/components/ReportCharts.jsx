import React, { useEffect, useRef, useCallback } from 'react';
import { FaChartPie, FaChartBar } from 'react-icons/fa';

const ReportCharts = ({ testResult }) => {
  const pieChartRef = useRef(null);
  const barChartRef = useRef(null);

  const renderCharts = useCallback(() => {
    if (!window.Chart || !testResult) return;

    const { scores, top3Categories } = testResult;

    // Pie Chart - Category Performance
    const pieCtx = pieChartRef.current?.getContext('2d');
    if (pieCtx) {
      if (pieChartRef.current.chartInstance) {
        pieChartRef.current.chartInstance.destroy();
      }

      const categories = Object.keys(scores);
      const categoryScores = Object.values(scores);

      pieChartRef.current.chartInstance = new window.Chart(pieCtx, {
        type: 'doughnut',
        data: {
          labels: categories,
          datasets: [{
            data: categoryScores,
            backgroundColor: [
              '#667eea',
              '#764ba2',
              '#f093fb',
              '#f5576c',
              '#4facfe',
              '#00f2fe',
              '#fa709a',
              '#fee140',
              '#30cfd0',
              '#c43a30'
            ],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              position: 'right',
              labels: {
                padding: 15,
                usePointStyle: true
              }
            },
            title: {
              display: true,
              text: 'Category-wise Performance Distribution',
              font: {
                size: 16,
                weight: 'bold'
              }
            }
          }
        }
      });
    }

    // Bar Chart - Top Categories
    const barCtx = barChartRef.current?.getContext('2d');
    if (barCtx) {
      if (barChartRef.current.chartInstance) {
        barChartRef.current.chartInstance.destroy();
      }

      const topCategories = top3Categories.map(cat => cat.category);
      const topScores = top3Categories.map(cat => cat.score);

      barChartRef.current.chartInstance = new window.Chart(barCtx, {
        type: 'bar',
        data: {
          labels: topCategories,
          datasets: [{
            label: 'Score',
            data: topScores,
            backgroundColor: [
              '#667eea',
              '#764ba2',
              '#f093fb'
            ],
            borderColor: [
              '#5568d3',
              '#653a91',
              '#d082ea'
            ],
            borderWidth: 2,
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true,
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              ticks: {
                stepSize: 20
              }
            }
          },
          plugins: {
            legend: {
              display: false
            },
            title: {
              display: true,
              text: 'Top 3 Career Categories',
              font: {
                size: 16,
                weight: 'bold'
              }
            }
          }
        }
      });
    }
  }, [testResult]);

  useEffect(() => {
    if (!testResult) return;

    // Load Chart.js dynamically
    const loadChartJs = async () => {
      if (window.Chart) {
        renderCharts();
      } else {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js';
        script.onload = renderCharts;
        document.head.appendChild(script);
      }
    };

    loadChartJs();

    return () => {
      const pieInstance = pieChartRef.current?.chartInstance;
      const barInstance = barChartRef.current?.chartInstance;
      if (pieInstance) {
        pieInstance.destroy();
      }
      if (barInstance) {
        barInstance.destroy();
      }
    };
  }, [testResult, renderCharts]);

  if (!testResult) return null;

  return (
    <div className="report-charts">
      <h3 className="mb-4">
        <FaChartPie className="me-2" /> Performance Charts
      </h3>

      <div className="row g-4">
        {/* Pie Chart */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <canvas ref={pieChartRef} style={{ maxHeight: '350px' }}></canvas>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <canvas ref={barChartRef} style={{ maxHeight: '350px' }}></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCharts;
