import React, { useState, useMemo } from 'react';
import { mockSendHistory } from '../data/mockData';
import Navigation from '../components/Navigation';
import '../styles/SendHistory.css';

const SendHistory = () => {
  const [history] = useState(mockSendHistory);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');

  const filteredAndSortedHistory = useMemo(() => {
    let filtered = history.filter(item => {
      const matchesSearch = 
        item.documentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.unitName.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesDate = true;
      if (selectedDate) {
        const itemDate = new Date(item.date.split(' ')[0]);
        const filterDate = new Date(selectedDate);
        matchesDate = itemDate.toDateString() === filterDate.toDateString();
      }
      
      return matchesSearch && matchesDate;
    });

    filtered.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

    return filtered;
  }, [history, searchTerm, selectedDate, sortOrder]);

  return (
    <div className="management-page">
      <Navigation />
      <div className="management-container">
        <h1 className="page-title">Lịch sử gửi</h1>
        <div className="filters-section">
          <div className="search-box">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 19L14.65 14.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              type="text"
              placeholder="Tìm kiếm tài liệu hoặc đơn vị..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <div className="filter-label">Thời gian:</div>
            <div className="date-filter-container">
              <input
                type="date"
                className="date-input"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              {selectedDate && (
                <button 
                  className="clear-date-btn"
                  onClick={() => setSelectedDate('')}
                  title="Xóa lọc ngày"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              )}
            </div>
          </div>

          <div className="filter-group">
            <div className="filter-label">Sắp xếp:</div>
            <div className="sort-buttons">
              <button
                className={`sort-btn ${sortOrder === 'desc' ? 'active' : ''}`}
                onClick={() => setSortOrder('desc')}
                title="Mới nhất trước"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 6L8 2L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 2V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Mới nhất
              </button>
              <button
                className={`sort-btn ${sortOrder === 'asc' ? 'active' : ''}`}
                onClick={() => setSortOrder('asc')}
                title="Cũ nhất trước"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 10L8 14L12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 14V2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Cũ nhất
              </button>
            </div>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Tài liệu</th>
                <th>Đơn vị nhận</th>
                <th>Thời gian gửi</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedHistory.map(item => (
                <tr key={item.id}>
                  <td>
                    <div className="document-name-cell">
                      <span>{item.documentName}</span>
                    </div>
                  </td>
                  <td>
                    <div className="unit-name-cell">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect width="16" height="16" rx="4" fill="url(#unitIcon)"/>
                        <defs>
                          <linearGradient id="unitIcon" x1="0" y1="0" x2="16" y2="16" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#667eea"/>
                            <stop offset="1" stopColor="#764ba2"/>
                          </linearGradient>
                        </defs>
                      </svg>
                      <span>{item.unitName}</span>
                    </div>
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`status-badge ${item.status === 'Đã gửi' ? 'sent' : item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="action-btn view" title="Xem chi tiết">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M8 3C4.66667 3 2 5.33333 1 8.66667C2 12 4.66667 14.3333 8 14.3333C11.3333 14.3333 14 12 15 8.66667C14 5.33333 11.3333 3 8 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M8 10.6667C9.47276 10.6667 10.6667 9.47276 10.6667 8C10.6667 6.52724 9.47276 5.33333 8 5.33333C6.52724 5.33333 5.33333 6.52724 5.33333 8C5.33333 9.47276 6.52724 10.6667 8 10.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <button className="action-btn resend" title="Gửi lại">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M1.33333 8C1.33333 11.6819 4.3181 14.6667 8 14.6667C9.52023 14.6667 10.9201 14.1922 12.0667 13.3733M14.6667 8C14.6667 4.3181 11.6819 1.33333 8 1.33333C6.47977 1.33333 5.0799 1.80781 3.93333 2.62667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M10.6667 5.33333L14.6667 1.33333L10.6667 1.33333V5.33333Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M5.33333 10.6667L1.33333 14.6667L5.33333 14.6667V10.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredAndSortedHistory.length === 0 && (
            <div className="empty-state">
              <p>Không tìm thấy lịch sử gửi nào</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SendHistory;

