import React from 'react';
import './TagsWidget.css';

const TagsWidget = () => {
    return (
        <section className="tags">
            <div className="section">
                <span className="widget-title">
                    <h5>Tags</h5>
                </span>
                <div className="widget-grid">
                    <div className="tag-item">
                        <p className="tag-title">#Civils Engineer</p>
                    </div>
                    <div className="tag-item">
                        <p className="tag-title">#Composite Steel</p>
                    </div>
                    <div className="tag-item">
                        <p className="tag-title">#Building</p>
                    </div>
                    <div className="tag-item">
                        <p className="tag-title">#concrete structures</p>
                    </div>
                    <div className="tag-item">
                        <p className="tag-title">#BS</p>
                    </div>
                    <div className="tag-item">
                        <p className="tag-title">#Chief Building</p>
                    </div>
                    <div className="tag-item">
                        <p className="tag-title">#1994</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TagsWidget;
