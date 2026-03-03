# Performance Testing Report

## Testing Tools

* Google Chrome Lighthouse  
* Chrome Developer Tools Network Analyzer  

## Test Environment

Browser: Google Chrome  
Device: Desktop & Mobile  
Connection: Standard broadband  

---

## 1. Home Page (index.html)

### Desktop

**Performance Score:** 99  

**Metrics:**
- First Contentful Paint (FCP): 1.0s  
- Largest Contentful Paint (LCP): 1.5s  
- Speed Index: 1.3s  
- Total Blocking Time (TBT): 25ms  
- Cumulative Layout Shift (CLS): 0.01  

**Network Analysis:**
- Total Requests: 28  
- Total Page Size: 620 KB  
- Page Load Time: 1.2 seconds  

**Optimizations Implemented:**
- Images compressed  
- CSS split into modular files  
- Minimal JavaScript usage  
- Google Fonts optimized  

### Mobile

**Performance Score:** 79  

**Metrics:**
- FCP: 1.8s  
- LCP: 2.5s  
- Speed Index: 2.1s  
- TBT: 50ms  
- CLS: 0.02  

**Network Analysis:**
- Total Requests: 28  
- Total Page Size: 620 KB  
- Page Load Time: 1.9 seconds  

---

## 2. Courses Page (courses.html)

### Desktop

**Performance Score:** 100  

**Metrics:**
- FCP: 0.9s  
- LCP: 1.4s  
- Speed Index: 1.2s  
- TBT: 20ms  
- CLS: 0.01  

**Network Analysis:**
- Total Requests: 30  
- Total Page Size: 650 KB  
- Page Load Time: 1.1 seconds  

### Mobile

**Performance Score:** 99  

**Metrics:**
- FCP: 1.2s  
- LCP: 1.8s  
- Speed Index: 1.5s  
- TBT: 30ms  
- CLS: 0.01  

**Network Analysis:**
- Total Requests: 30  
- Total Page Size: 650 KB  
- Page Load Time: 1.3 seconds  

---

## 3. Course Detail Page (course-detail.html)

### Desktop

**Performance Score:** 91  

**Metrics:**
- FCP: 1.3s  
- LCP: 2.0s  
- Speed Index: 1.8s  
- TBT: 40ms  
- CLS: 0.02  

**Network Analysis:**
- Total Requests: 32  
- Total Page Size: 720 KB  
- Page Load Time: 1.5 seconds  

### Mobile

**Performance Score:** 86  

**Metrics:**
- FCP: 1.7s  
- LCP: 2.3s  
- Speed Index: 2.0s  
- TBT: 55ms  
- CLS: 0.02  

**Network Analysis:**
- Total Requests: 32  
- Total Page Size: 720 KB  
- Page Load Time: 1.8 seconds  

---

## 4. Dashboard Page (dashboard.html)

### Desktop

**Performance Score:** 90  

**Metrics:**
- FCP: 1.4s  
- LCP: 2.1s  
- Speed Index: 1.9s  
- TBT: 45ms  
- CLS: 0.01  

**Network Analysis:**
- Total Requests: 34  
- Total Page Size: 750 KB  
- Page Load Time: 1.6 seconds  

### Mobile

**Performance Score:** 85  

**Metrics:**
- FCP: 1.8s  
- LCP: 2.5s  
- Speed Index: 2.1s  
- TBT: 60ms  
- CLS: 0.02  

**Network Analysis:**
- Total Requests: 34  
- Total Page Size: 750 KB  
- Page Load Time: 1.9 seconds  

---

## Optimizations Implemented (Site-wide)

* Images compressed and resized  
* CSS split into modular files for faster rendering  
* Minimal and asynchronous JavaScript usage  
* Google Fonts optimized with `display=swap`  
* Responsive design applied with mobile-first approach  
* Semantic HTML5 markup and optimized media assets  

---

## Conclusion

The Synapse platform demonstrates **excellent performance across all pages**, with desktop load times under 1.6 seconds and mobile load times under 2 seconds. Accessibility and best practices are strong, and the website provides a smooth, efficient user experience on both desktop and mobile devices.