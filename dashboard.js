// Dashboard functionality
let currentEditingId = null;

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
    loadTemplates();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Add template form submission
    document.getElementById('templateForm').addEventListener('submit', handleAddTemplate);
    
    // Edit template form submission
    document.getElementById('editTemplateForm').addEventListener('submit', handleEditTemplate);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('editModal');
        if (event.target === modal) {
            closeEditModal();
        }
    });
}

// Load dashboard statistics
async function loadDashboardData() {
    try {
        const response = await fetch('/admin/api/dashboard');
        if (!response.ok) {
            throw new Error('Failed to load dashboard data');
        }
        
        const data = await response.json();
        
        document.getElementById('totalTemplates').textContent = data.totalTemplates;
        document.getElementById('totalCategories').textContent = data.categories.length;
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showAlert('Failed to load dashboard data', 'error');
    }
}

// Load all templates
async function loadTemplates() {
    try {
        const response = await fetch('/admin/api/templates');
        if (!response.ok) {
            throw new Error('Failed to load templates');
        }
        
        const templates = await response.json();
        displayTemplates(templates);
        
    } catch (error) {
        console.error('Error loading templates:', error);
        showAlert('Failed to load templates', 'error');
    }
}

// Display templates in table
function displayTemplates(templates) {
    const tbody = document.getElementById('templatesTableBody');
    tbody.innerHTML = '';
    
    if (templates.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #666;">No templates found</td></tr>';
        return;
    }
    
    templates.forEach(template => {
        const row = document.createElement('tr');
        
        const createdDate = new Date(template.created_at).toLocaleDateString();
        const templatePreview = template.template_text.length > 100 
            ? template.template_text.substring(0, 100) + '...' 
            : template.template_text;
        
        row.innerHTML = `
            <td>${template.id}</td>
            <td><span class="category-badge" data-category="${template.category}">${template.category}</span></td>
            <td>${template.subcategory || 'N/A'}</td>
            <td>${template.purpose}</td>
            <td title="${template.template_text}">${templatePreview}</td>
            <td>${createdDate}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" onclick="openEditModal(${template.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="delete-btn" onclick="deleteTemplate(${template.id})">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Toggle add template form visibility
function toggleAddForm() {
    const form = document.getElementById('addTemplateForm');
    const btn = document.getElementById('toggleAddBtn');
    
    if (form.classList.contains('hidden')) {
        form.classList.remove('hidden');
        btn.innerHTML = '<i class="fas fa-minus"></i> Hide Form';
    } else {
        form.classList.add('hidden');
        btn.innerHTML = '<i class="fas fa-plus"></i> Show Form';
        // Reset form
        document.getElementById('templateForm').reset();
    }
}

// Handle add template form submission
async function handleAddTemplate(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const templateData = {
        category: formData.get('category'),
        subcategory: formData.get('subcategory'),
        purpose: formData.get('purpose'),
        template_text: formData.get('template_text')
    };
    
    try {
        const response = await fetch('/admin/api/templates', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(templateData)
        });
        
        const result = await response.json();
        
        if (response.ok && result.success) {
            showAlert('Template added successfully!', 'success');
            event.target.reset();
            toggleAddForm();
            loadTemplates();
            loadDashboardData();
        } else {
            showAlert(result.error || 'Failed to add template', 'error');
        }
        
    } catch (error) {
        console.error('Error adding template:', error);
        showAlert('Network error. Please try again.', 'error');
    }
}

// Open edit modal
async function openEditModal(templateId) {
    try {
        const response = await fetch('/admin/api/templates');
        const templates = await response.json();
        const template = templates.find(t => t.id === templateId);
        
        if (!template) {
            showAlert('Template not found', 'error');
            return;
        }
        
        // Populate edit form
        document.getElementById('editTemplateId').value = template.id;
        document.getElementById('editCategory').value = template.category;
        document.getElementById('editSubcategory').value = template.subcategory || '';
        document.getElementById('editPurpose').value = template.purpose;
        document.getElementById('editTemplateText').value = template.template_text;
        
        // Show modal
        document.getElementById('editModal').style.display = 'block';
        currentEditingId = templateId;
        
    } catch (error) {
        console.error('Error loading template for edit:', error);
        showAlert('Failed to load template data', 'error');
    }
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    document.getElementById('editTemplateForm').reset();
    currentEditingId = null;
}

// Handle edit template form submission
async function handleEditTemplate(event) {
    event.preventDefault();
    
    const templateId = document.getElementById('editTemplateId').value;
    const formData = new FormData(event.target);
    const templateData = {
        category: formData.get('category'),
        subcategory: formData.get('subcategory'),
        purpose: formData.get('purpose'),
        template_text: formData.get('template_text')
    };
    
    try {
        const response = await fetch(`/admin/api/templates/${templateId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(templateData)
        });
        
        const result = await response.json();
        
        if (response.ok && result.success) {
            showAlert('Template updated successfully!', 'success');
            closeEditModal();
            loadTemplates();
            loadDashboardData();
        } else {
            showAlert(result.error || 'Failed to update template', 'error');
        }
        
    } catch (error) {
        console.error('Error updating template:', error);
        showAlert('Network error. Please try again.', 'error');
    }
}

// Delete template
async function deleteTemplate(templateId) {
    if (!confirm('Are you sure you want to delete this template? This action cannot be undone.')) {
        return;
    }
    
    try {
        const response = await fetch(`/admin/api/templates/${templateId}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (response.ok && result.success) {
            showAlert('Template deleted successfully!', 'success');
            loadTemplates();
            loadDashboardData();
        } else {
            showAlert(result.error || 'Failed to delete template', 'error');
        }
        
    } catch (error) {
        console.error('Error deleting template:', error);
        showAlert('Network error. Please try again.', 'error');
    }
}

// Show alert message
function showAlert(message, type) {
    const alertElement = type === 'success' 
        ? document.getElementById('successAlert')
        : document.getElementById('errorAlert');
    
    alertElement.textContent = message;
    alertElement.style.display = 'block';
    
    // Hide alert after 5 seconds
    setTimeout(() => {
        alertElement.style.display = 'none';
    }, 5000);
    
    // Scroll to top to show alert
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Logout function
async function logout() {
    if (!confirm('Are you sure you want to logout?')) {
        return;
    }
    
    try {
        const response = await fetch('/admin/logout', {
            method: 'POST'
        });
        
        if (response.ok) {
            window.location.href = '/admin';
        } else {
            showAlert('Logout failed. Please try again.', 'error');
        }
        
    } catch (error) {
        console.error('Error during logout:', error);
        showAlert('Network error during logout.', 'error');
    }
}

// Utility function to format dates
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

// Add some CSS for category badges
const style = document.createElement('style');
style.textContent = `
    .category-badge {
        background: #667eea;
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 500;
        text-transform: capitalize;
    }
    
    .category-badge[data-category="E-commerce"] {
        background: #28a745;
    }
    
    .category-badge[data-category="Restaurant"] {
        background: #dc3545;
    }
    
    .category-badge[data-category="Service-Based Business"] {
        background: #007bff;
    }
    
    .category-badge[data-category="Real Estate"] {
        background: #6f42c1;
    }
    
    .category-badge[data-category="Consulting"] {
        background: #20c997;
    }
    
    .category-badge[data-category="Healthcare"] {
        background: #fd7e14;
    }
    
    .category-badge[data-category="Education"] {
        background: #e83e8c;
    }
    
    .category-badge[data-category="Technology"] {
        background: #6c757d;
    }
    
    .category-badge[data-category="Fitness"] {
        background: #ffc107;
        color: #333;
    }
    
    .category-badge[data-category="Beauty & Wellness"] {
        background: #f8d7da;
        color: #721c24;
    }
    
    .category-badge[data-category="Financial Services"] {
        background: #17a2b8;
    }
    
    .category-badge[data-category="Legal Services"] {
        background: #343a40;
    }
`;
document.head.appendChild(style);