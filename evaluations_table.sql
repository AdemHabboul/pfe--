-- Create evaluations table
CREATE TABLE evaluations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    checklist_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    date_evaluation DATETIME NOT NULL,
    
    -- Foreign keys
    FOREIGN KEY (checklist_id) REFERENCES checklists(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    
    -- Constraints
    CONSTRAINT chk_rating_range CHECK (rating >= 1 AND rating <= 5),
    CONSTRAINT uk_user_checklist UNIQUE (user_id, checklist_id)
);

-- Create indexes for better performance
CREATE INDEX idx_evaluations_checklist_id ON evaluations(checklist_id);
CREATE INDEX idx_evaluations_user_id ON evaluations(user_id);
CREATE INDEX idx_evaluations_date_evaluation ON evaluations(date_evaluation);

-- Optional: Add a trigger to automatically set date_evaluation to current timestamp
DELIMITER //
CREATE TRIGGER trg_evaluations_set_date 
BEFORE INSERT ON evaluations
FOR EACH ROW
BEGIN
    IF NEW.date_evaluation IS NULL THEN
        SET NEW.date_evaluation = NOW();
    END IF;
END//
DELIMITER ;
