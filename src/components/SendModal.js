import React, { useState, useEffect } from 'react';
import { mockUnits, getSuggestedUnits } from '../data/mockData';
import { useNotification } from '../context/NotificationContext';
import '../styles/SendModal.css';

const SendModal = ({ document, onClose, onSendSuccess }) => {
  const [suggestedUnits, setSuggestedUnits] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAll, setShowAll] = useState(false);
  const { success, error } = useNotification();

  useEffect(() => {
    const suggestedIds = getSuggestedUnits(document.name);
    const suggested = mockUnits.filter(unit => suggestedIds.includes(unit.id));
    setSuggestedUnits(suggested);
  }, [document]);

  const allUnits = showAll ? mockUnits : suggestedUnits;
  const filteredUnits = allUnits.filter(unit =>
    unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    unit.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleUnitSelection = (unitId) => {
    setSelectedUnits(prev =>
      prev.includes(unitId)
        ? prev.filter(id => id !== unitId)
        : [...prev, unitId]
    );
  };

  const handleSend = () => {
    if (selectedUnits.length > 0) {
      const selectedUnitNames = mockUnits
        .filter(unit => selectedUnits.includes(unit.id))
        .map(unit => unit.name);
      
      const unitText = selectedUnits.length === 1 
        ? `đơn vị "${selectedUnitNames[0]}"`
        : `${selectedUnits.length} đơn vị`;
      
      success(`Đã gửi "${document.name}" đến ${unitText}`);
      onSendSuccess();
    } else {
      error('Vui lòng chọn ít nhất một đơn vị');
    }
  };

  return (
    <div className="send-modal-overlay" onClick={onClose}>
      <div className="send-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="send-modal-header">
          <h2>Gửi tài liệu</h2>
          <button className="close-button" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="send-modal-body">
          <div className="document-preview">
            <div className="preview-icon">
              {document.type === 'PDF' && <span className="file-type pdf">PDF</span>}
              {document.type === 'DOCX' && <span className="file-type docx">DOC</span>}
              {document.type === 'PPTX' && <span className="file-type pptx">PPT</span>}
              {document.type === 'XLSX' && <span className="file-type xlsx">XLS</span>}
            </div>
            <div className="preview-info">
              <h3>{document.name}</h3>
              <p>{document.type} • {document.size}</p>
            </div>
          </div>

          <div className="ai-suggestion-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2L12.09 7.26L18 8.27L14 12.14L14.91 18.02L10 15.77L5.09 18.02L6 12.14L2 8.27L7.91 7.26L10 2Z" fill="currentColor"/>
            </svg>
            <span>Đơn vị được AI gợi ý</span>
          </div>

          <div className="search-box">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 19L14.65 14.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              type="text"
              placeholder="Tìm kiếm đơn vị..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {!showAll && (
            <button className="show-all-button" onClick={() => setShowAll(true)}>
              Hiển thị tất cả đơn vị
            </button>
          )}

          <div className="units-list">
            {filteredUnits.map(unit => {
              const isSelected = selectedUnits.includes(unit.id);
              const isSuggested = suggestedUnits.some(u => u.id === unit.id);
              
              return (
                <div
                  key={unit.id}
                  className={`unit-item ${isSelected ? 'selected' : ''} ${isSuggested ? 'suggested' : ''}`}
                  onClick={() => toggleUnitSelection(unit.id)}
                >
                  <div className="unit-checkbox">
                    {isSelected && (
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M16.667 5L7.5 14.167L3.333 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                  <div className="unit-info">
                    <h4>{unit.name}</h4>
                    <p>{unit.code} • {unit.email}</p>
                  </div>
                  {isSuggested && (
                    <span className="suggested-badge">AI gợi ý</span>
                  )}
                </div>
              );
            })}
          </div>

          {filteredUnits.length === 0 && (
            <div className="empty-state">
              <p>Không tìm thấy đơn vị nào</p>
            </div>
          )}
        </div>

        <div className="send-modal-footer">
          <button className="cancel-button" onClick={onClose}>
            Hủy
          </button>
          <button 
            className="confirm-send-button"
            onClick={handleSend}
            disabled={selectedUnits.length === 0}
          >
            Gửi ({selectedUnits.length})
          </button>
        </div>
      </div>
    </div>
  );
};

export default SendModal;

