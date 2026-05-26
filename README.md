# Mainframe DB2 Storage Intelligence Dashboard

A modern, enterprise-grade web dashboard for monitoring DB2 Mainframe storage and DASD capacity analysis. This dashboard provides visual monitoring, intelligent insights, and proactive alerts for database administrators.

## 🎯 Purpose

Replace manual checking of daily generated job reports with an interactive GUI dashboard that provides:
- Real-time storage monitoring
- Visual analytics and trends
- Proactive alerts and recommendations
- AI-powered insights
- Easy-to-understand interface for both experienced DBAs and junior team members

## ✨ Features

### 1. **Header Section**
- Dashboard title and branding
- Real-time clock with current date/time
- Last report refresh timestamp
- Environment selector (Production/Test/QA)
- Global search functionality for DB/Tablespace/Storage Group

### 2. **KPI Summary Cards**
Eight key performance indicators with trend indicators:
- Total DASD Capacity
- Used Storage
- Available Storage
- Total Databases Monitored
- Total Tablespaces Monitored
- Objects Crossing Threshold
- Critical Alerts Count
- Daily Growth Percentage

Each card includes:
- Color-coded icons
- Current values
- Trend arrows (up/down/neutral)
- Growth percentages

### 3. **Storage Utilization Overview**
Visual charts for storage analysis:
- **Pie Chart**: Used vs Available DASD storage
- **Donut Chart**: Storage Group utilization distribution
- **Bar Chart**: Top 10 databases by storage consumption
- **Stacked Chart**: Tablespace utilization by database

### 4. **Historical Trends**
Time-series analysis with:
- Daily storage growth trend
- Database growth comparison
- Interactive zoom and pan capabilities
- Hover details for data points

### 5. **Threshold Monitoring**
Health dashboard with three categories:
- **Green (Healthy)**: <70% utilization
- **Yellow (Warning)**: 70-85% utilization
- **Red (Critical)**: >85% utilization

Each category shows:
- Count of objects
- Detailed list with utilization percentages
- Recommended actions

### 6. **Alerts and Anomalies**
Priority-based alert system:
- Critical (Red)
- High (Orange)
- Medium (Yellow)
- Low (Blue)

Alert cards display:
- Priority badge
- Alert message
- Timestamp
- Visual indicators

### 7. **AI Insights Panel**
Automated intelligence featuring:
- Growth pattern analysis
- Anomaly detection
- Predictive analytics
- Actionable recommendations
- Trend identification

### 8. **Drill-down Navigation**
Three-level exploration:
1. **Storage Groups** → 2. **Databases** → 3. **Tablespaces**

Interactive table showing:
- Object name
- Current size
- Maximum size
- Utilization percentage
- Growth trend
- Last update time
- Status badge
- Detail view action

### 9. **Report Integration**
Data source management:
- Upload report files (.txt, .csv, .dat)
- Read report datasets from mainframe
- Manual refresh button
- Auto-refresh toggle (30-minute intervals)
- Last refresh timestamp display

### 10. **Responsive Design**
- Mobile-friendly layout
- Tablet optimization
- Desktop full-screen experience
- Adaptive charts and tables

## 🎨 Design Theme

**IBM Enterprise Style**
- Professional blue/white/gray color palette
- IBM Plex Sans font family
- Clean card-based layout
- Smooth animations and transitions
- Accessible color contrasts
- Modern shadows and depth

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Web server (optional, can run locally)

### Installation

1. **Clone or download the project files:**
   ```
   Mainframes_dashboard/
   ├── index.html
   ├── styles.css
   ├── script.js
   └── README.md
   ```

2. **Open the dashboard:**
   - **Option 1**: Double-click `index.html` to open in your default browser
   - **Option 2**: Use a local web server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js (with http-server)
     npx http-server
     ```
   - Navigate to `http://localhost:8000`

### No Installation Required
The dashboard uses CDN-hosted libraries:
- Chart.js 4.4.0 (for visualizations)
- Font Awesome 6.4.0 (for icons)
- Google Fonts (IBM Plex Sans)

## 📊 Data Integration

### Current Implementation
The dashboard currently uses **sample data** for demonstration purposes. The data structure is defined in `script.js`.

### Production Integration

To integrate with actual mainframe data:

1. **Daily Job Reports**
   - Reports generated at 6:00 AM EST
   - Expected formats: .txt, .csv, .dat

2. **Data Structure Required**
   ```javascript
   {
     totalCapacity: number,      // Total DASD capacity in TB
     usedStorage: number,         // Used storage in TB
     availableStorage: number,    // Available storage in TB
     totalDatabases: number,      // Count of databases
     totalTablespaces: number,    // Count of tablespaces
     thresholdCrossed: number,    // Objects over threshold
     criticalAlerts: number,      // Critical alert count
     dailyGrowth: number,         // Daily growth percentage
     
     storageGroups: [...],        // Storage group details
     databases: [...],            // Database details
     tablespaces: [...],          // Tablespace details
     alerts: [...],               // Alert messages
     insights: [...],             // AI-generated insights
     historicalData: {...}        // Time-series data
   }
   ```

3. **Integration Methods**
   - **File Upload**: Use the upload button to load report files
   - **API Integration**: Modify `script.js` to fetch data from REST API
   - **Direct Dataset Read**: Connect to mainframe datasets
   - **Scheduled Updates**: Implement auto-refresh with backend service

## 🔧 Customization

### Modify Thresholds
Edit in `script.js`:
```javascript
// Current thresholds
const THRESHOLD_WARNING = 70;  // Warning at 70%
const THRESHOLD_CRITICAL = 85; // Critical at 85%
```

### Change Color Scheme
Edit CSS variables in `styles.css`:
```css
:root {
    --ibm-blue: #0f62fe;
    --color-green: #24a148;
    --color-yellow: #f1c21b;
    --color-red: #da1e28;
    /* ... more colors */
}
```

### Adjust Auto-Refresh Interval
Modify in `script.js`:
```javascript
// Change from 30 minutes to desired interval
const AUTO_REFRESH_INTERVAL = 30 * 60 * 1000; // milliseconds
```

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 🎯 Use Cases

1. **Daily Monitoring**
   - Quick overview of storage health
   - Identify capacity issues
   - Track growth trends

2. **Capacity Planning**
   - Analyze historical growth
   - Predict future requirements
   - Plan resource allocation

3. **Incident Response**
   - Real-time alerts
   - Critical threshold notifications
   - Recommended actions

4. **Reporting**
   - Visual reports for management
   - Trend analysis
   - Performance metrics

5. **Training**
   - Easy-to-understand interface
   - Visual learning for junior DBAs
   - Self-service information access

## 🔐 Security Considerations

For production deployment:
- Implement authentication and authorization
- Use HTTPS for secure communication
- Sanitize file uploads
- Validate data inputs
- Implement role-based access control
- Audit logging for sensitive operations

## 📈 Future Enhancements

Potential improvements:
- [ ] Real-time data streaming
- [ ] Advanced AI/ML predictions
- [ ] Custom alert rules
- [ ] Email/SMS notifications
- [ ] Export reports to PDF
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Custom dashboard layouts
- [ ] Integration with ITSM tools
- [ ] Mobile app version

## 🤝 Support

For issues or questions:
1. Check the documentation
2. Review sample data structure
3. Verify browser compatibility
4. Check console for errors

## 📄 License

This dashboard is provided as-is for enterprise use.

## 👥 Credits

**Powered by IBM Mainframe DB2 Storage Intelligence Dashboard**

Built with:
- Chart.js for data visualization
- Font Awesome for icons
- IBM Design Language principles
- Modern web standards (HTML5, CSS3, ES6+)

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Status**: Production Ready (with sample data)