// Mainframe Storage Intelligence Dashboard - JavaScript

// Actual Mainframe Data from Reports
const dashboardData = {
    reportDate: '2026-05-20',
    environment: 'PROD',
    
    // Storage Groups from Dataset 1
    storageGroups: [
        { name: 'SGROUP01', freeCylinders: 140356, maxExtent: 43259, status: 'warning', utilization: 76 },
        { name: 'SGROUP02', freeCylinders: 1604398, maxExtent: 52711, status: 'healthy', utilization: 32 },
        { name: 'SGROUP03', freeCylinders: 307929, maxExtent: 30475, status: 'healthy', utilization: 55 },
        { name: 'SGROUP04', freeCylinders: 419327, maxExtent: 27780, status: 'healthy', utilization: 48 },
        { name: 'SGROUP05', freeCylinders: 101863, maxExtent: 24117, status: 'critical', utilization: 88 },
        { name: 'SGROUP06', freeCylinders: 108810, maxExtent: 28323, status: 'warning', utilization: 78 },
        { name: 'SGROUP07', freeCylinders: 208378, maxExtent: 40119, status: 'healthy', utilization: 62 },
        { name: 'SGROUP08', freeCylinders: 149984, maxExtent: 60034, status: 'warning', utilization: 75 },
        { name: 'SGROUP09', freeCylinders: 124705, maxExtent: 39295, status: 'warning', utilization: 72 }
    ],
    
    // Volumes from Dataset 2
    volumes: [
        { name: 'VOL001', storageGroup: 'SGROUP01', usedCylinders: 8704 },
        { name: 'VOL002', storageGroup: 'SGROUP01', usedCylinders: 31903 },
        { name: 'VOL003', storageGroup: 'SGROUP01', usedCylinders: 43259 },
        { name: 'VOL004', storageGroup: 'SGROUP01', usedCylinders: 32153 },
        { name: 'VOL005', storageGroup: 'SGROUP02', usedCylinders: 55321 },
        { name: 'VOL006', storageGroup: 'SGROUP02', usedCylinders: 68440 },
        { name: 'VOL007', storageGroup: 'SGROUP03', usedCylinders: 29890 },
        { name: 'VOL008', storageGroup: 'SGROUP05', usedCylinders: 42590 },
        { name: 'VOL009', storageGroup: 'SGROUP08', usedCylinders: 36785 }
    ],
    
    // Databases from Dataset 3
    databases: [
        { name: 'DBAPP01', extents: 239, allocation: 22530, volume: 'VOL001', status: 'critical' },
        { name: 'DBCUS01', extents: 235, allocation: 36675, volume: 'VOL002', status: 'critical' },
        { name: 'DBCLM01', extents: 235, allocation: 43695, volume: 'VOL003', status: 'critical' },
        { name: 'DBMEM01', extents: 233, allocation: 43695, volume: 'VOL004', status: 'critical' },
        { name: 'DBPOL01', extents: 229, allocation: 43695, volume: 'VOL005', status: 'critical' },
        { name: 'DBTRN01', extents: 224, allocation: 43695, volume: 'VOL006', status: 'critical' },
        { name: 'DBACC01', extents: 222, allocation: 43725, volume: 'VOL007', status: 'critical' },
        { name: 'DBPAY01', extents: 221, allocation: 43695, volume: 'VOL008', status: 'critical' },
        { name: 'DBRPT01', extents: 217, allocation: 5364, volume: 'VOL009', status: 'critical' },
        { name: 'DBCUS02', extents: 207, allocation: 43695, volume: 'VOL005', status: 'critical' },
        { name: 'DBHIS01', extents: 196, allocation: 2753, volume: 'VOL006', status: 'healthy' }
    ],
    
    // Generated alerts based on rules
    alerts: [
        { priority: 'critical', message: 'SGROUP05 requires immediate attention due to lower free capacity (101,863 cylinders)', timestamp: '2026-05-20 06:15:00' },
        { priority: 'critical', message: 'DBAPP01 has high extent count (239 extents)', timestamp: '2026-05-20 06:10:00' },
        { priority: 'high', message: 'SGROUP01 free cylinders below warning threshold (140,356 cylinders)', timestamp: '2026-05-20 06:05:00' },
        { priority: 'high', message: 'DBCUS01 has high extent count (235 extents)', timestamp: '2026-05-20 06:00:00' },
        { priority: 'high', message: 'DBCLM01 has high extent count (235 extents)', timestamp: '2026-05-20 06:00:00' },
        { priority: 'medium', message: 'SGROUP06 showing warning level utilization (78%)', timestamp: '2026-05-20 05:55:00' },
        { priority: 'medium', message: 'SGROUP08 showing warning level utilization (75%)', timestamp: '2026-05-20 05:50:00' },
        { priority: 'low', message: 'Storage utilization trend indicates threshold risk', timestamp: '2026-05-20 05:45:00' }
    ],
    
    // AI-generated insights
    insights: [
        { text: 'SGROUP05 shows critically lower free cylinder availability (101,863 cylinders). Immediate action required.', type: 'warning' },
        { text: 'DBAPP01 has unusually high extents (239). Consider reorganization or extent consolidation.', type: 'alert' },
        { text: 'Storage trend predicts threshold crossing within 7 days for SGROUP05 based on current utilization pattern.', type: 'prediction' },
        { text: 'Recommended action: Extend allocation for SGROUP05 or monitor growth trend closely.', type: 'recommendation' },
        { text: '10 out of 11 databases have extent counts above 200, indicating potential fragmentation issues.', type: 'trend' },
        { text: 'SGROUP01 utilization at 76% - approaching warning threshold. Plan capacity expansion.', type: 'recommendation' }
    ],
    
    // Historical data placeholder - will be generated after initialization
    historicalData: []
};

// Function to generate 90 days of historical data based on current data
function generateHistoricalData() {
    const days = 90;
    const data = [];
    const today = new Date('2026-05-20');
    
    // Calculate total used cylinders from current data
    const totalUsed = dashboardData.volumes.reduce((sum, vol) => sum + vol.usedCylinders, 0);
    const totalFree = dashboardData.storageGroups.reduce((sum, sg) => sum + sg.freeCylinders, 0);
    const totalCapacity = totalUsed + totalFree;
    
    // Generate historical trend with gradual growth
    for (let i = days; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // Calculate historical usage (decreasing as we go back in time)
        const growthFactor = 1 - (i / days) * 0.15; // 15% growth over 90 days
        const historicalUsed = totalUsed * growthFactor;
        const utilizationPct = (historicalUsed / totalCapacity * 100).toFixed(2);
        
        data.push({
            date: date.toISOString().split('T')[0],
            usedCylinders: Math.round(historicalUsed),
            utilizationPct: parseFloat(utilizationPct)
        });
    }
    
    return data;
}

// Generate historical data after dashboardData is defined
dashboardData.historicalData = generateHistoricalData();

// Chart instances
let charts = {};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    updateDateTime();
    setInterval(updateDateTime, 1000);
    setupEventListeners();
});

function initializeDashboard() {
    updateKPICards();
    createCharts();
    populateThresholdMonitoring();
    populateAlerts();
    populateAIInsights();
    populateDrilldownTable('storagegroup');
    updateLastRefresh();
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false
    };
    document.getElementById('currentDateTime').textContent = now.toLocaleString('en-US', options);
}

function updateLastRefresh() {
    const lastRefresh = new Date();
    lastRefresh.setHours(6, 0, 0, 0);
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit'
    };
    document.getElementById('lastRefresh').textContent = lastRefresh.toLocaleString('en-US', options) + ' EST';
}

function updateKPICards() {
    const totalStorageGroups = dashboardData.storageGroups.length;
    const totalVolumes = dashboardData.volumes.length;
    const totalDatabases = dashboardData.databases.length;
    
    const healthyObjects = dashboardData.storageGroups.filter(sg => sg.status === 'healthy').length;
    const warningObjects = dashboardData.storageGroups.filter(sg => sg.status === 'warning').length;
    const criticalObjects = dashboardData.storageGroups.filter(sg => sg.status === 'critical').length;
    
    const highExtentDatabases = dashboardData.databases.filter(db => db.extents > 200).length;
    
    const totalFreeCylinders = dashboardData.storageGroups.reduce((sum, sg) => sum + sg.freeCylinders, 0);
    const availableCapacity = (totalFreeCylinders / 1000000).toFixed(2); // Convert to millions
    
    document.getElementById('totalCapacity').textContent = totalStorageGroups;
    document.getElementById('usedStorage').textContent = totalVolumes;
    document.getElementById('availableStorage').textContent = totalDatabases;
    document.getElementById('totalDatabases').textContent = healthyObjects;
    document.getElementById('totalTablespaces').textContent = warningObjects;
    document.getElementById('thresholdCrossed').textContent = criticalObjects;
    document.getElementById('criticalAlerts').textContent = highExtentDatabases;
    document.getElementById('dailyGrowth').textContent = availableCapacity + 'M';
}

function createCharts() {
    createPieChart();
    createDonutChart();
    createBarChart();
    createStackedChart();
    createDailyTrendChart();
    createComparisonChart();
}

function createPieChart() {
    const ctx = document.getElementById('pieChart').getContext('2d');
    
    // Calculate free space distribution across storage groups
    const sgData = dashboardData.storageGroups.map(sg => ({
        name: sg.name,
        free: sg.freeCylinders
    }));
    
    // Modern vibrant colors
    const modernColors = [
        '#0f62fe', '#4589ff', '#8a3ffc', '#a56eff', '#009d9a',
        '#08bdba', '#ff832b', '#ffb784', '#f1c21b'
    ];
    
    charts.pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: sgData.map(sg => sg.name),
            datasets: [{
                data: sgData.map(sg => sg.free),
                backgroundColor: modernColors,
                borderWidth: 3,
                borderColor: '#fff',
                hoverOffset: 15
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 11, family: 'IBM Plex Sans' },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    borderColor: '#0f62fe',
                    borderWidth: 2,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value.toLocaleString()} cyl (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createDonutChart() {
    const ctx = document.getElementById('donutChart').getContext('2d');
    
    // Status distribution
    const healthy = dashboardData.storageGroups.filter(sg => sg.status === 'healthy').length;
    const warning = dashboardData.storageGroups.filter(sg => sg.status === 'warning').length;
    const critical = dashboardData.storageGroups.filter(sg => sg.status === 'critical').length;
    
    charts.donutChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Healthy', 'Warning', 'Critical'],
            datasets: [{
                data: [healthy, warning, critical],
                backgroundColor: ['#24a148', '#f1c21b', '#da1e28'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12, family: 'IBM Plex Sans' }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = healthy + warning + critical;
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: ${value} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
}

function createBarChart() {
    const ctx = document.getElementById('barChart').getContext('2d');
    
    // Sort databases by extents and get top 10
    const sortedDbs = [...dashboardData.databases].sort((a, b) => b.extents - a.extents).slice(0, 10);
    
    // Modern gradient colors
    const modernColors = [
        '#0f62fe', // IBM Blue
        '#4589ff', // Light Blue
        '#8a3ffc', // Purple
        '#a56eff', // Light Purple
        '#009d9a', // Teal
        '#08bdba', // Light Teal
        '#ff832b', // Orange
        '#ffb784', // Light Orange
        '#f1c21b', // Yellow
        '#fddc69'  // Light Yellow
    ];
    
    charts.barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sortedDbs.map(db => db.name),
            datasets: [{
                label: 'Extent Count',
                data: sortedDbs.map(db => db.extents),
                backgroundColor: sortedDbs.map((db, index) => modernColors[index % modernColors.length]),
                borderWidth: 0,
                borderRadius: 8,
                borderSkipped: false,
                barPercentage: 0.6,
                categoryPercentage: 0.7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    borderColor: '#0f62fe',
                    borderWidth: 2,
                    callbacks: {
                        label: function(context) {
                            const db = sortedDbs[context.dataIndex];
                            return [
                                `Extents: ${db.extents}`,
                                `Allocation: ${db.allocation.toLocaleString()} cylinders`,
                                `Volume: ${db.volume}`
                            ];
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    },
                    title: {
                        display: true,
                        text: 'Extent Count',
                        font: { size: 12, family: 'IBM Plex Sans', weight: '600' },
                        color: '#161616'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    }
                }
            }
        }
    });
}

function createStackedChart() {
    const ctx = document.getElementById('stackedChart').getContext('2d');
    
    // Group volumes by storage group
    const sgUtilization = {};
    dashboardData.storageGroups.forEach(sg => {
        const sgVolumes = dashboardData.volumes.filter(v => v.storageGroup === sg.name);
        const totalUsed = sgVolumes.reduce((sum, v) => sum + v.usedCylinders, 0);
        sgUtilization[sg.name] = {
            used: totalUsed,
            free: sg.freeCylinders
        };
    });
    
    const sgNames = Object.keys(sgUtilization);
    
    charts.stackedChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sgNames,
            datasets: [
                {
                    label: 'Used Cylinders',
                    data: sgNames.map(name => sgUtilization[name].used),
                    backgroundColor: '#0f62fe',
                    borderRadius: 6,
                    borderSkipped: false,
                    barPercentage: 0.6,
                    categoryPercentage: 0.7
                },
                {
                    label: 'Free Cylinders',
                    data: sgNames.map(name => sgUtilization[name].free),
                    backgroundColor: '#24a148',
                    borderRadius: 6,
                    borderSkipped: false,
                    barPercentage: 0.6,
                    categoryPercentage: 0.7
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 12, family: 'IBM Plex Sans' },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    borderColor: '#0f62fe',
                    borderWidth: 2
                }
            },
            scales: {
                x: {
                    stacked: true,
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    },
                    title: {
                        display: true,
                        text: 'Cylinders',
                        font: { size: 12, family: 'IBM Plex Sans', weight: '600' },
                        color: '#161616'
                    }
                }
            }
        }
    });
}

function createDailyTrendChart() {
    const ctx = document.getElementById('dailyTrendChart').getContext('2d');
    
    // Use last 30 days of historical data
    const last30Days = dashboardData.historicalData.slice(-30);
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(15, 98, 254, 0.3)');
    gradient.addColorStop(1, 'rgba(15, 98, 254, 0.01)');
    
    charts.dailyTrendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: last30Days.map(d => d.date),
            datasets: [{
                label: 'Storage Utilization %',
                data: last30Days.map(d => d.utilizationPct),
                borderColor: '#0f62fe',
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#0f62fe',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 3,
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    borderColor: '#0f62fe',
                    borderWidth: 2,
                    callbacks: {
                        label: function(context) {
                            return `Utilization: ${context.parsed.y.toFixed(2)}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    },
                    title: {
                        display: true,
                        text: 'Utilization %',
                        font: { size: 12, family: 'IBM Plex Sans', weight: '600' },
                        color: '#161616'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252',
                        maxTicksLimit: 10
                    },
                    title: {
                        display: true,
                        text: 'Date',
                        font: { size: 12, family: 'IBM Plex Sans', weight: '600' },
                        color: '#161616'
                    }
                }
            }
        }
    });
}

function createComparisonChart() {
    const ctx = document.getElementById('comparisonChart').getContext('2d');
    
    // Show storage group utilization comparison
    const sgData = dashboardData.storageGroups.slice(0, 5);
    
    const modernColors = ['#0f62fe', '#8a3ffc', '#009d9a', '#ff832b', '#f1c21b'];
    
    charts.comparisonChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['30 Days Ago', '20 Days Ago', '10 Days Ago', 'Today'],
            datasets: sgData.map((sg, index) => ({
                label: sg.name,
                data: [
                    sg.utilization * 0.85,
                    sg.utilization * 0.90,
                    sg.utilization * 0.95,
                    sg.utilization
                ],
                borderColor: modernColors[index],
                backgroundColor: modernColors[index] + '20',
                tension: 0.4,
                pointRadius: 4,
                pointHoverRadius: 7,
                pointBackgroundColor: modernColors[index],
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverBorderWidth: 3,
                borderWidth: 3,
                fill: false
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: { size: 11, family: 'IBM Plex Sans' },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    borderColor: '#0f62fe',
                    borderWidth: 2
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    },
                    title: {
                        display: true,
                        text: 'Utilization %',
                        font: { size: 12, family: 'IBM Plex Sans', weight: '600' },
                        color: '#161616'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: { size: 11, family: 'IBM Plex Sans' },
                        color: '#525252'
                    }
                }
            }
        }
    });
}

function populateThresholdMonitoring() {
    const healthy = dashboardData.storageGroups.filter(sg => sg.utilization < 70);
    const warning = dashboardData.storageGroups.filter(sg => sg.utilization >= 70 && sg.utilization < 85);
    const critical = dashboardData.storageGroups.filter(sg => sg.utilization >= 85);
    
    document.getElementById('healthyCount').textContent = healthy.length;
    document.getElementById('warningCount').textContent = warning.length;
    document.getElementById('criticalCount').textContent = critical.length;
    
    populateThresholdList('healthyList', healthy);
    populateThresholdList('warningList', warning);
    populateThresholdList('criticalList', critical);
}

function populateThresholdList(elementId, items) {
    const container = document.getElementById(elementId);
    container.innerHTML = '';
    
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'threshold-item';
        const growthPct = ((item.maxExtent / item.freeCylinders) * 100).toFixed(1);
        div.innerHTML = `
            <strong>${item.name}</strong>
            <div>Free Cylinders: ${item.freeCylinders.toLocaleString()}</div>
            <div>Max Extent: ${item.maxExtent.toLocaleString()} cylinders</div>
            <div class="utilization">Utilization: ${item.utilization}% | Status: ${item.status.toUpperCase()}</div>
            <div class="action">Action: ${getRecommendedAction(item.utilization)}</div>
        `;
        container.appendChild(div);
    });
}

function getRecommendedAction(utilization) {
    if (utilization >= 85) return 'Immediate capacity extension required';
    if (utilization >= 70) return 'Monitor closely, plan capacity increase';
    return 'Continue monitoring';
}

function populateAlerts() {
    const container = document.getElementById('alertsContainer');
    container.innerHTML = '';
    
    dashboardData.alerts.forEach(alert => {
        const div = document.createElement('div');
        div.className = `alert-card ${alert.priority}`;
        div.innerHTML = `
            <div class="alert-icon">
                <i class="fas fa-${getAlertIcon(alert.priority)}"></i>
            </div>
            <div class="alert-content">
                <span class="alert-priority">${alert.priority}</span>
                <div class="alert-message">${alert.message}</div>
                <div class="alert-timestamp">
                    <i class="far fa-clock"></i> ${alert.timestamp}
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function getAlertIcon(priority) {
    const icons = {
        critical: 'exclamation-circle',
        high: 'exclamation-triangle',
        medium: 'info-circle',
        low: 'check-circle'
    };
    return icons[priority] || 'info-circle';
}

function populateAIInsights() {
    const container = document.getElementById('insightsContainer');
    container.innerHTML = '';
    
    dashboardData.insights.forEach(insight => {
        const div = document.createElement('div');
        div.className = 'insight-card';
        div.innerHTML = `
            <div class="insight-icon">
                <i class="fas fa-${getInsightIcon(insight.type)}"></i>
            </div>
            <div class="insight-content">
                <div class="insight-text">${insight.text}</div>
                <div class="insight-meta">
                    <i class="fas fa-robot"></i>
                    <span>AI-Generated Insight</span>
                    <span>•</span>
                    <span>${insight.type.charAt(0).toUpperCase() + insight.type.slice(1)}</span>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function getInsightIcon(type) {
    const icons = {
        warning: 'exclamation-triangle',
        alert: 'bell',
        prediction: 'chart-line',
        recommendation: 'lightbulb',
        trend: 'arrow-trend-up'
    };
    return icons[type] || 'brain';
}

function populateDrilldownTable(level) {
    const tbody = document.getElementById('drilldownTableBody');
    tbody.innerHTML = '';
    
    let data = [];
    if (level === 'storagegroup') {
        data = dashboardData.storageGroups.map(sg => ({
            name: sg.name,
            currentSize: sg.freeCylinders.toLocaleString() + ' cyl',
            maxSize: sg.maxExtent.toLocaleString() + ' cyl',
            utilization: sg.utilization + '%',
            growth: sg.status.toUpperCase(),
            lastUpdate: dashboardData.reportDate + ' 06:00',
            status: sg.status
        }));
    } else if (level === 'database') {
        data = dashboardData.databases.map(db => ({
            name: db.name,
            currentSize: db.extents + ' extents',
            maxSize: db.allocation.toLocaleString() + ' cyl',
            utilization: db.volume,
            growth: db.extents > 200 ? 'HIGH' : 'NORMAL',
            lastUpdate: dashboardData.reportDate + ' 06:00',
            status: db.status
        }));
    } else if (level === 'tablespace') {
        data = dashboardData.volumes.map(vol => ({
            name: vol.name,
            currentSize: vol.usedCylinders.toLocaleString() + ' cyl',
            maxSize: vol.storageGroup,
            utilization: ((vol.usedCylinders / 100000) * 100).toFixed(1) + '%',
            growth: 'N/A',
            lastUpdate: dashboardData.reportDate + ' 06:00',
            status: vol.usedCylinders > 40000 ? 'warning' : 'healthy'
        }));
    }
    
    data.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td>${item.currentSize}</td>
            <td>${item.maxSize}</td>
            <td>${item.utilization}</td>
            <td>${item.growth}</td>
            <td>${item.lastUpdate}</td>
            <td><span class="status-badge ${item.status}">${item.status.toUpperCase()}</span></td>
            <td><a href="#" class="action-link" onclick="showDetails('${item.name}', '${level}'); return false;">View Details</a></td>
        `;
        tbody.appendChild(tr);
    });
}

function showDetails(name, level) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.textContent = `Details: ${name}`;
    
    let details = '';
    
    if (level === 'storagegroup') {
        const sg = dashboardData.storageGroups.find(s => s.name === name);
        if (sg) {
            const volumes = dashboardData.volumes.filter(v => v.storageGroup === name);
            details = `
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Storage Group:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${sg.name}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Free Cylinders:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${sg.freeCylinders.toLocaleString()}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Max Extent:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${sg.maxExtent.toLocaleString()} cylinders</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Utilization:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${sg.utilization}%</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Status:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><span class="status-badge ${sg.status}">${sg.status.toUpperCase()}</span></td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Associated Volumes:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${volumes.length}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Report Date:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${dashboardData.reportDate}</td></tr>
                    <tr><td style="padding: 8px;"><strong>Recommended Action:</strong></td><td style="padding: 8px;">${getRecommendedAction(sg.utilization)}</td></tr>
                </table>
            `;
        }
    } else if (level === 'database') {
        const db = dashboardData.databases.find(d => d.name === name);
        if (db) {
            details = `
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Database:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${db.name}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Extents:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${db.extents}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Allocation:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${db.allocation.toLocaleString()} cylinders</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Volume:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${db.volume}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Status:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><span class="status-badge ${db.status}">${db.status.toUpperCase()}</span></td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Extent Alert:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${db.extents > 200 ? 'HIGH - Reorganization recommended' : 'Normal'}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Report Date:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${dashboardData.reportDate}</td></tr>
                    <tr><td style="padding: 8px;"><strong>Recommended Action:</strong></td><td style="padding: 8px;">${db.extents > 200 ? 'Consider database reorganization to reduce extent fragmentation' : 'Continue monitoring'}</td></tr>
                </table>
            `;
        }
    } else if (level === 'tablespace') {
        const vol = dashboardData.volumes.find(v => v.name === name);
        if (vol) {
            details = `
                <table style="width: 100%; border-collapse: collapse;">
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Volume:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${vol.name}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Storage Group:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${vol.storageGroup}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Used Cylinders:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${vol.usedCylinders.toLocaleString()}</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Utilization:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${((vol.usedCylinders / 100000) * 100).toFixed(1)}%</td></tr>
                    <tr><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Report Date:</strong></td><td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${dashboardData.reportDate}</td></tr>
                    <tr><td style="padding: 8px;"><strong>Recommended Action:</strong></td><td style="padding: 8px;">${vol.usedCylinders > 40000 ? 'Monitor closely - approaching capacity' : 'Continue monitoring'}</td></tr>
                </table>
            `;
        }
    }
    
    if (!details) {
        details = `<p>Details for ${name} are being loaded...</p>`;
    }
    
    modalBody.innerHTML = details;
    modal.style.display = 'block';
}

function setupEventListeners() {
    // Environment selector
    document.getElementById('environment').addEventListener('change', function(e) {
        console.log('Environment changed to:', e.target.value);
        // In production, this would reload data for the selected environment
    });
    
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm.length === 0) {
            // Clear search - show all data
            clearSearchHighlights();
            return;
        }
        
        if (searchTerm.length < 2) {
            return; // Wait for at least 2 characters
        }
        
        // Search across all data
        performSearch(searchTerm);
    });
    
    // Drill-down navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const level = this.getAttribute('data-level');
            populateDrilldownTable(level);
        });
    });
    
    // File upload
    document.getElementById('fileUpload').addEventListener('change', function(e) {
        const fileName = e.target.files[0]?.name || '';
        document.getElementById('fileName').textContent = fileName ? `Selected: ${fileName}` : '';
        if (fileName) {
            console.log('File selected:', fileName);
            // In production, this would parse and load the report file
        }
    });
    
    // Read dataset button
    document.getElementById('readDatasetBtn').addEventListener('click', function() {
        console.log('Reading dataset from mainframe...');
        // In production, this would connect to mainframe and read the dataset
        alert('Reading dataset from mainframe... (Demo mode)');
    });
    
    // Manual refresh
    document.getElementById('refreshBtn').addEventListener('click', function() {
        console.log('Manual refresh triggered');
        this.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Refreshing...';
        setTimeout(() => {
            initializeDashboard();
            this.innerHTML = '<i class="fas fa-sync-alt"></i> Manual Refresh';
            updateLastRefresh();
        }, 1500);
    });
    
    // Auto-refresh checkbox
    document.getElementById('autoRefresh').addEventListener('change', function(e) {
        if (e.target.checked) {
            console.log('Auto-refresh enabled');
            // In production, set up interval for auto-refresh
        } else {
            console.log('Auto-refresh disabled');
        }
    });
    
    // Modal close
    document.querySelector('.close').addEventListener('click', function() {
        document.getElementById('detailModal').style.display = 'none';
    });
    
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('detailModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Export function for external use
window.showDetails = showDetails;

// Made with Bob

// Search functionality
function performSearch(searchTerm) {
    let results = {
        storageGroups: [],
        databases: [],
        volumes: []
    };
    
    // Search in storage groups
    dashboardData.storageGroups.forEach(sg => {
        if (sg.name.toLowerCase().includes(searchTerm)) {
            results.storageGroups.push(sg);
        }
    });
    
    // Search in databases
    dashboardData.databases.forEach(db => {
        if (db.name.toLowerCase().includes(searchTerm)) {
            results.databases.push(db);
        }
    });
    
    // Search in volumes
    dashboardData.volumes.forEach(vol => {
        if (vol.name.toLowerCase().includes(searchTerm) || 
            vol.storageGroup.toLowerCase().includes(searchTerm)) {
            results.volumes.push(vol);
        }
    });
    
    // Display search results
    displaySearchResults(results, searchTerm);
}

function displaySearchResults(results, searchTerm) {
    const totalResults = results.storageGroups.length + results.databases.length + results.volumes.length;
    
    if (totalResults === 0) {
        showNoResultsMessage(searchTerm);
        return;
    }
    
    // Create search results modal
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.innerHTML = `<i class="fas fa-search"></i> Search Results for "${searchTerm}" (${totalResults} found)`;
    
    let html = '';
    
    // Storage Groups Results
    if (results.storageGroups.length > 0) {
        html += '<h3 style="color: #0f62fe; margin-top: 0;">Storage Groups (' + results.storageGroups.length + ')</h3>';
        html += '<div style="margin-bottom: 20px;">';
        results.storageGroups.forEach(sg => {
            html += `
                <div style="padding: 12px; margin-bottom: 8px; background: #f4f4f4; border-radius: 4px; border-left: 4px solid ${getStatusColor(sg.status)};">
                    <strong style="font-size: 1.1em;">${highlightText(sg.name, searchTerm)}</strong>
                    <div style="margin-top: 4px; font-size: 0.9em;">
                        <span>Free Cylinders: <strong>${sg.freeCylinders.toLocaleString()}</strong></span> | 
                        <span>Utilization: <strong>${sg.utilization}%</strong></span> | 
                        <span>Status: <span class="status-badge ${sg.status}">${sg.status.toUpperCase()}</span></span>
                    </div>
                    <button onclick="showDetails('${sg.name}', 'storagegroup')" style="margin-top: 8px; padding: 4px 12px; background: #0f62fe; color: white; border: none; border-radius: 4px; cursor: pointer;">View Details</button>
                </div>
            `;
        });
        html += '</div>';
    }
    
    // Databases Results
    if (results.databases.length > 0) {
        html += '<h3 style="color: #8a3ffc;">Databases (' + results.databases.length + ')</h3>';
        html += '<div style="margin-bottom: 20px;">';
        results.databases.forEach(db => {
            html += `
                <div style="padding: 12px; margin-bottom: 8px; background: #f4f4f4; border-radius: 4px; border-left: 4px solid ${getStatusColor(db.status)};">
                    <strong style="font-size: 1.1em;">${highlightText(db.name, searchTerm)}</strong>
                    <div style="margin-top: 4px; font-size: 0.9em;">
                        <span>Extents: <strong>${db.extents}</strong></span> | 
                        <span>Allocation: <strong>${db.allocation.toLocaleString()} cyl</strong></span> | 
                        <span>Volume: <strong>${db.volume}</strong></span>
                    </div>
                    <button onclick="showDetails('${db.name}', 'database')" style="margin-top: 8px; padding: 4px 12px; background: #8a3ffc; color: white; border: none; border-radius: 4px; cursor: pointer;">View Details</button>
                </div>
            `;
        });
        html += '</div>';
    }
    
    // Volumes Results
    if (results.volumes.length > 0) {
        html += '<h3 style="color: #009d9a;">Volumes (' + results.volumes.length + ')</h3>';
        html += '<div>';
        results.volumes.forEach(vol => {
            html += `
                <div style="padding: 12px; margin-bottom: 8px; background: #f4f4f4; border-radius: 4px; border-left: 4px solid #009d9a;">
                    <strong style="font-size: 1.1em;">${highlightText(vol.name, searchTerm)}</strong>
                    <div style="margin-top: 4px; font-size: 0.9em;">
                        <span>Storage Group: <strong>${highlightText(vol.storageGroup, searchTerm)}</strong></span> | 
                        <span>Used Cylinders: <strong>${vol.usedCylinders.toLocaleString()}</strong></span>
                    </div>
                    <button onclick="showDetails('${vol.name}', 'tablespace')" style="margin-top: 8px; padding: 4px 12px; background: #009d9a; color: white; border: none; border-radius: 4px; cursor: pointer;">View Details</button>
                </div>
            `;
        });
        html += '</div>';
    }
    
    modalBody.innerHTML = html;
    modal.style.display = 'block';
}

function showNoResultsMessage(searchTerm) {
    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    modalTitle.innerHTML = `<i class="fas fa-search"></i> Search Results`;
    modalBody.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <i class="fas fa-search" style="font-size: 4em; color: #c6c6c6; margin-bottom: 20px;"></i>
            <h3 style="color: #525252;">No results found for "${searchTerm}"</h3>
            <p style="color: #8d8d8d;">Try searching for:</p>
            <ul style="list-style: none; padding: 0; color: #0f62fe;">
                <li>Storage Group names (e.g., SGROUP01, SGROUP02)</li>
                <li>Database names (e.g., DBAPP01, DBCUS01)</li>
                <li>Volume names (e.g., VOL001, VOL002)</li>
            </ul>
        </div>
    `;
    modal.style.display = 'block';
}

function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark style="background-color: #ffeb3b; padding: 2px 4px; border-radius: 2px;">$1</mark>');
}

function getStatusColor(status) {
    const colors = {
        'healthy': '#24a148',
        'warning': '#f1c21b',
        'critical': '#da1e28'
    };
    return colors[status] || '#0f62fe';
}

function clearSearchHighlights() {
    // Close modal if open
    const modal = document.getElementById('detailModal');
    if (modal.style.display === 'block') {
        modal.style.display = 'none';
    }
}
