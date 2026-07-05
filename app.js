// ==========================================================================
// ApexCRM - Core Javascript Application
// ==========================================================================

// Seed Data for First-Time Load
const defaultCustomers = [
    { id: "cust-1", name: "عبد الله الحربي", company: "أرامكو السعودية", email: "a.harbi@aramco.com", phone: "+966 50 123 4567", value: 45000, status: "proposal", date: "2026-06-15" },
    { id: "cust-2", name: "سارة القحطاني", company: "شركة النهدي الطبية", email: "s.qahtani@nahdi.sa", phone: "+966 54 987 6543", value: 12500, status: "contacted", date: "2026-06-28" },
    { id: "cust-3", name: "خالد الشمري", company: "سدافكو", email: "k.shamri@sadafco.com", phone: "+966 56 444 8888", value: 68000, status: "won", date: "2026-07-01" },
    { id: "cust-4", name: "فاطمة الرويلي", company: "مجموعة الطيار للسفر", email: "f.rowaily@altayyar.com", phone: "+966 55 222 1111", value: 30000, status: "lead", date: "2026-07-03" },
    { id: "cust-5", name: "عمر العتيبي", company: "شركة الاتصالات السعودية (STC)", email: "o.otaibi@stc.com.sa", phone: "+966 53 333 4444", value: 95000, status: "won", date: "2026-05-20" },
    { id: "cust-6", name: "محمد المهندس", company: "شركة البحر الأحمر للتطوير", email: "m.mohandis@redsea.sa", phone: "+966 59 777 6666", value: 110000, status: "proposal", date: "2026-06-10" },
    { id: "cust-7", name: "ريما الدوسري", company: "بنك الراجحي", email: "r.dousari@alrajhibank.com.sa", phone: "+966 50 888 9999", value: 5000, status: "lost", date: "2026-06-30" }
];

const defaultTasks = [
    { id: "task-1", title: "متابعة عرض السعر مع شركة أرامكو", clientId: "cust-1", dueDate: "2026-07-10", priority: "high", completed: false },
    { id: "task-2", title: "إرسال الاتفاقية القانونية المعتمدة لشركة النهدي", clientId: "cust-2", dueDate: "2026-07-08", priority: "medium", completed: false },
    { id: "task-3", title: "عقد الاجتماع التعريفي الأول لمشروع البحر الأحمر", clientId: "cust-6", dueDate: "2026-07-15", priority: "high", completed: false },
    { id: "task-4", title: "إرسال باقة الترحيب ودليل العميل لخالد الشمري", clientId: "cust-3", dueDate: "2026-07-05", priority: "low", completed: true }
];

// Multilingual Translations Dictionary
const translations = {
    ar: {
        // Sidebar & Navigation
        "nav-dashboard": "لوحة التحكم",
        "nav-customers": "العملاء",
        "nav-deals": "لوحة الصفقات",
        "nav-tasks": "المهام",
        
        // Header
        "title-dashboard": "لوحة التحكم",
        "subtitle-dashboard": "أهلاً بك مجدداً، إليك نظرة عامة على أعمالك اليوم.",
        "title-customers": "إدارة العملاء",
        "subtitle-customers": "قائمة بجميع عملائك والعملاء المحتملين وتحديث بياناتهم.",
        "title-deals": "لوحة الصفقات",
        "subtitle-deals": "عرض مرئي لمراحل مبيعات الصفقات وسحبها وإفلاتها.",
        "title-tasks": "المهام والأنشطة",
        "subtitle-tasks": "تتبع مهامك اليومية ومتابعات العملاء المجدولة.",
        "search-placeholder": "بحث عن عملاء، شركات...",
        "role-admin": "مدير النظام",
        
        // Dashboard Metrics
        "metric-total-clients": "إجمالي العملاء",
        "metric-active-deals": "الصفقات النشطة",
        "metric-won-deals": "الصفقات الناجحة",
        "metric-tasks-pending": "المهام المعلقة",
        "trend-this-month": "هذا الشهر",
        "trend-vs-last-week": "مقارنة بالأسبوع الماضي",
        
        // Dashboard Charts & Logs
        "chart-sales-growth": "نمو المبيعات الشهري",
        "chart-deal-stages": "توزيع حالات العملاء",
        "recent-activities": "آخر الأنشطة والعمليات",
        "activity-added-customer": "قام بإضافة عميل جديد <strong>{name}</strong> من شركة <strong>{company}</strong>.",
        "activity-updated-customer": "قام بتحديث بيانات العميل <strong>{name}</strong>.",
        "activity-deleted-customer": "قام بحذف العميل <strong>{name}</strong>.",
        "activity-moved-deal": "قام بنقل صفقة <strong>{name}</strong> إلى مرحلة <strong>{status}</strong>.",
        "activity-completed-task": "أنجز المهمة: <strong>{title}</strong>.",
        "activity-added-task": "أضاف مهمة جديدة: <strong>{title}</strong>.",
        
        // Customers Section
        "search-customer-placeholder": "ابحث باسم العميل أو الشركة...",
        "status-all": "كل الحالات",
        "btn-add-customer": "إضافة عميل جديد",
        "th-name": "اسم العميل",
        "th-company": "الشركة",
        "th-email": "البريد الإلكتروني",
        "th-phone": "الهاتف",
        "th-value": "قيمة الصفقة",
        "th-status": "الحالة",
        "th-actions": "إجراءات",
        "no-customers-found": "لم يتم العثور على أي عملاء مطبقين للبحث",
        
        // Customer Status Stages
        "status-lead": "جديد (محتمل)",
        "status-contacted": "تم التواصل",
        "status-proposal": "تقديم عرض",
        "status-won": "تم الفوز",
        "status-lost": "خسارة الصفقة",
        
        // Deals Section
        "pipeline-total": "إجمالي خط المبيعات:",
        "kanban-drag-tip": "يمكنك سحب وإفلات بطاقات الصفقات لتعديل مراحلها وتحديث قيمتها.",
        
        // Tasks Section
        "add-new-task": "إضافة مهمة جديدة",
        "task-label-title": "عنوان المهمة",
        "task-title-placeholder": "مثال: إرسال العقد الفني لشركة أرامكو...",
        "task-label-client": "العميل المرتبط بها",
        "task-label-date": "تاريخ الاستحقاق",
        "task-label-priority": "الأولوية",
        "btn-create-task": "إنشاء المهمة",
        "all-tasks": "قائمة المهام",
        "task-filter-all": "الكل",
        "task-filter-pending": "قيد الانتظار",
        "task-filter-completed": "المكتملة",
        "no-tasks-found": "لا توجد مهام معروضة",
        "priority-low": "منخفضة",
        "priority-medium": "متوسطة",
        "priority-high": "عالية",
        
        // Modals & General Form Inputs
        "modal-add-title": "إضافة عميل جديد",
        "modal-edit-title": "تعديل بيانات العميل",
        "form-label-name": "اسم العميل بالكامل *",
        "name-placeholder": "مثال: عبد الله الغامدي...",
        "form-label-company": "اسم الشركة / المؤسسة *",
        "company-placeholder": "مثال: شركة الحلول الرقمية...",
        "form-label-value": "قيمة الصفقة المتوقعة ($) *",
        "value-placeholder": "مثال: 15000...",
        "form-label-email": "البريد الإلكتروني *",
        "form-label-phone": "رقم الجوال *",
        "form-label-status": "مرحلة الصفقة (الحالة) *",
        "btn-cancel": "إلغاء",
        "btn-save": "حفظ العميل",
        
        // Toast Messages
        "toast-save-success": "تم حفظ بيانات العميل بنجاح",
        "toast-delete-success": "تم حذف العميل بنجاح",
        "toast-task-added": "تمت إضافة المهمة بنجاح",
        "toast-task-updated": "تم تحديث حالة المهمة",
        "toast-deal-moved": "تم تحديث مرحلة الصفقة وتعديل الإحصائيات",
        "no-associated-client": "غير مرتبط بعميل"
    },
    en: {
        // Sidebar & Navigation
        "nav-dashboard": "Dashboard",
        "nav-customers": "Customers",
        "nav-deals": "Deals Board",
        "nav-tasks": "Tasks",
        
        // Header
        "title-dashboard": "Dashboard",
        "subtitle-dashboard": "Welcome back! Here's your business overview today.",
        "title-customers": "Customer Management",
        "subtitle-customers": "List of all your customers and potential leads, edit details.",
        "title-deals": "Deals Board",
        "subtitle-deals": "Visual kanban representation of your deals and pipelines.",
        "title-tasks": "Tasks & Activities",
        "subtitle-tasks": "Track your daily tasks and scheduled client followups.",
        "search-placeholder": "Search clients, companies...",
        "role-admin": "Administrator",
        
        // Dashboard Metrics
        "metric-total-clients": "Total Clients",
        "metric-active-deals": "Active Deals",
        "metric-won-deals": "Won Deals",
        "metric-tasks-pending": "Pending Tasks",
        "trend-this-month": "this month",
        "trend-vs-last-week": "vs last week",
        
        // Dashboard Charts & Logs
        "chart-sales-growth": "Monthly Revenue Growth",
        "chart-deal-stages": "Customer Status Distribution",
        "recent-activities": "Recent Activities",
        "activity-added-customer": "Added a new client <strong>{name}</strong> from <strong>{company}</strong>.",
        "activity-updated-customer": "Updated client info for <strong>{name}</strong>.",
        "activity-deleted-customer": "Deleted client <strong>{name}</strong>.",
        "activity-moved-deal": "Moved deal <strong>{name}</strong> to stage <strong>{status}</strong>.",
        "activity-completed-task": "Completed task: <strong>{title}</strong>.",
        "activity-added-task": "Created a new task: <strong>{title}</strong>.",
        
        // Customers Section
        "search-customer-placeholder": "Search client or company...",
        "status-all": "All Statuses",
        "btn-add-customer": "Add New Client",
        "th-name": "Client Name",
        "th-company": "Company",
        "th-email": "Email",
        "th-phone": "Phone",
        "th-value": "Deal Value",
        "th-status": "Status",
        "th-actions": "Actions",
        "no-customers-found": "No matching clients found",
        
        // Customer Status Stages
        "status-lead": "Lead",
        "status-contacted": "Contacted",
        "status-proposal": "Proposal",
        "status-won": "Won",
        "status-lost": "Lost",
        
        // Deals Section
        "pipeline-total": "Total Sales Pipeline:",
        "kanban-drag-tip": "You can drag and drop deal cards to change their stage.",
        
        // Tasks Section
        "add-new-task": "Add New Task",
        "task-label-title": "Task Title",
        "task-title-placeholder": "e.g., Send technical proposal...",
        "task-label-client": "Linked Client",
        "task-label-date": "Due Date",
        "task-label-priority": "Priority",
        "btn-create-task": "Create Task",
        "all-tasks": "Tasks List",
        "task-filter-all": "All",
        "task-filter-pending": "Pending",
        "task-filter-completed": "Completed",
        "no-tasks-found": "No tasks to display",
        "priority-low": "Low",
        "priority-medium": "Medium",
        "priority-high": "High",
        
        // Modals & General Form Inputs
        "modal-add-title": "Add New Client",
        "modal-edit-title": "Edit Client Details",
        "form-label-name": "Full Client Name *",
        "name-placeholder": "e.g., Abdullah Al-Ghamdi...",
        "form-label-company": "Company / Organization *",
        "company-placeholder": "e.g., Digital Solutions Co...",
        "form-label-value": "Expected Deal Value ($) *",
        "value-placeholder": "e.g., 15000...",
        "form-label-email": "Email Address *",
        "form-label-phone": "Phone Number *",
        "form-label-status": "Deal Stage (Status) *",
        "btn-cancel": "Cancel",
        "btn-save": "Save Client",
        
        // Toast Messages
        "toast-save-success": "Client details saved successfully",
        "toast-delete-success": "Client deleted successfully",
        "toast-task-added": "Task added successfully",
        "toast-task-updated": "Task status updated",
        "toast-deal-moved": "Deal stage updated and metrics recalculated",
        "no-associated-client": "No associated client"
    }
};

// Global App State
let state = {
    customers: [],
    tasks: [],
    activities: [],
    currentLanguage: 'ar',
    activeTab: 'dashboard',
    taskFilter: 'all'
};

// Chart instances
let salesChartInstance = null;
let stagesChartInstance = null;

// ==========================================================================
// Initialization & LocalStorage Integration
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initApp();
});

function loadState() {
    // Load customers
    const storedCustomers = localStorage.getItem('apexcrm_customers');
    if (storedCustomers) {
        state.customers = JSON.parse(storedCustomers);
    } else {
        state.customers = defaultCustomers;
        saveCustomersToStorage();
    }

    // Load tasks
    const storedTasks = localStorage.getItem('apexcrm_tasks');
    if (storedTasks) {
        state.tasks = JSON.parse(storedTasks);
    } else {
        state.tasks = defaultTasks;
        saveTasksToStorage();
    }

    // Load activities
    const storedActivities = localStorage.getItem('apexcrm_activities');
    if (storedActivities) {
        state.activities = JSON.parse(storedActivities);
    } else {
        // Seed initial activity actions log
        state.activities = [
            { type: 'added-task', data: { title: "متابعة عرض السعر مع شركة أرامكو" }, time: "قبل ساعتين" },
            { type: 'moved-deal', data: { name: "عمر العتيبي", status: "won" }, time: "قبل ٤ ساعات" },
            { type: 'added-customer', data: { name: "فاطمة الرويلي", company: "مجموعة الطيار للسفر" }, time: "قبل يوم" }
        ];
        saveActivitiesToStorage();
    }

    // Load language preference
    const storedLang = localStorage.getItem('apexcrm_lang');
    if (storedLang) {
        state.currentLanguage = storedLang;
    } else {
        state.currentLanguage = 'ar';
    }
}

function saveCustomersToStorage() {
    localStorage.setItem('apexcrm_customers', JSON.stringify(state.customers));
}

function saveTasksToStorage() {
    localStorage.setItem('apexcrm_tasks', JSON.stringify(state.tasks));
}

function saveActivitiesToStorage() {
    localStorage.setItem('apexcrm_activities', JSON.stringify(state.activities));
}

function addActivity(type, data) {
    const timeText = state.currentLanguage === 'ar' ? 'الآن' : 'Just now';
    state.activities.unshift({
        type: type,
        data: data,
        time: timeText
    });
    // Keep max 15 activities
    if (state.activities.length > 15) {
        state.activities.pop();
    }
    saveActivitiesToStorage();
}

// ==========================================================================
// Setup Listeners and Interface Functions
// ==========================================================================

function initApp() {
    // Apply initial language setup (RTL vs LTR)
    applyLanguage(state.currentLanguage);

    // Sidebar Tab Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const tabId = item.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Language Toggle Listener
    document.getElementById('lang-toggle').addEventListener('click', () => {
        const nextLang = state.currentLanguage === 'ar' ? 'en' : 'ar';
        state.currentLanguage = nextLang;
        localStorage.setItem('apexcrm_lang', nextLang);
        applyLanguage(nextLang);
        renderApp();
    });

    // Modal Control Events
    document.getElementById('add-customer-btn').addEventListener('click', () => openCustomerModal());
    document.getElementById('modal-close-btn').addEventListener('click', closeCustomerModal);
    document.getElementById('modal-cancel-btn').addEventListener('click', closeCustomerModal);
    
    // Customer Form Submit
    document.getElementById('customer-form').addEventListener('submit', handleCustomerFormSubmit);

    // Task Form Submit
    document.getElementById('task-create-form').addEventListener('submit', handleTaskFormSubmit);

    // Customer Filtering / Searching
    document.getElementById('customer-search-input').addEventListener('input', renderCustomers);
    document.getElementById('customer-status-filter').addEventListener('change', renderCustomers);
    
    // Global Header Search (triggers searching on Customer tab & switches context)
    document.getElementById('global-search').addEventListener('input', (e) => {
        const query = e.target.value;
        if (state.activeTab !== 'customers') {
            switchTab('customers');
        }
        document.getElementById('customer-search-input').value = query;
        renderCustomers();
    });

    // Task Filter Chips
    document.getElementById('task-filter-all').addEventListener('click', () => setTaskFilter('all'));
    document.getElementById('task-filter-pending').addEventListener('click', () => setTaskFilter('pending'));
    document.getElementById('task-filter-completed').addEventListener('click', () => setTaskFilter('completed'));

    // Init Drag and Drop for Kanban Columns
    initKanbanDragEvents();

    // Perform Initial Render
    renderApp();
}

function switchTab(tabId) {
    state.activeTab = tabId;
    
    // Update Sidebar Navigation state UI
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('data-tab') === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Show/hide content panes
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    
    const activePane = document.getElementById(`tab-${tabId}`);
    if (activePane) {
        activePane.classList.add('active');
    }

    // Refresh dynamic values & headers
    updateHeader();
    renderApp();
}

function updateHeader() {
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');
    
    // Read translation keys based on current tab
    const titleKey = `title-${state.activeTab}`;
    const subtitleKey = `subtitle-${state.activeTab}`;

    pageTitle.textContent = getTranslation(titleKey);
    pageSubtitle.textContent = getTranslation(subtitleKey);
}

function setTaskFilter(filter) {
    state.taskFilter = filter;
    
    // Update filter chips classes
    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.classList.remove('active');
    });
    
    document.getElementById(`task-filter-${filter}`).classList.add('active');
    renderTasks();
}

// ==========================================================================
// Translation Engine
// ==========================================================================

function getTranslation(key, params = {}) {
    const lang = state.currentLanguage;
    let translation = translations[lang][key] || translations['en'][key] || key;
    
    // Interpolate placeholders like {name}
    Object.keys(params).forEach(param => {
        translation = translation.replace(`{${param}}`, params[param]);
    });
    
    return translation;
}

function applyLanguage(lang) {
    const body = document.body;
    const langToggleBtnText = document.getElementById('lang-btn-text');

    if (lang === 'ar') {
        body.className = 'rtl-mode';
        body.dir = 'rtl';
        langToggleBtnText.textContent = 'English';
    } else {
        body.className = 'ltr-mode';
        body.dir = 'ltr';
        langToggleBtnText.textContent = 'العربية';
    }

    // Translate all components marked with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = getTranslation(key);
    });

    // Translate dynamic placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = getTranslation(key);
    });
    
    updateHeader();
}

// ==========================================================================
// Toast Notification System
// ==========================================================================

function showToast(messageKey, duration = 3000) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    
    toastMsg.textContent = getTranslation(messageKey);
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, duration);
}

// ==========================================================================
// Modal Handlers (CRUD operations UI)
// ==========================================================================

function openCustomerModal(customer = null) {
    const modal = document.getElementById('customer-modal');
    const form = document.getElementById('customer-form');
    const modalTitle = document.getElementById('modal-title');
    
    form.reset();
    
    if (customer) {
        // Edit Mode
        modalTitle.textContent = getTranslation("modal-edit-title");
        document.getElementById('customer-id').value = customer.id;
        document.getElementById('client-name').value = customer.name;
        document.getElementById('client-company').value = customer.company;
        document.getElementById('client-value').value = customer.value;
        document.getElementById('client-email').value = customer.email;
        document.getElementById('client-phone').value = customer.phone;
        document.getElementById('client-status').value = customer.status;
    } else {
        // Create Mode
        modalTitle.textContent = getTranslation("modal-add-title");
        document.getElementById('customer-id').value = '';
    }
    
    modal.classList.remove('hidden');
}

function closeCustomerModal() {
    document.getElementById('customer-modal').classList.add('hidden');
}

function handleCustomerFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('customer-id').value;
    const name = document.getElementById('client-name').value;
    const company = document.getElementById('client-company').value;
    const value = parseFloat(document.getElementById('client-value').value) || 0;
    const email = document.getElementById('client-email').value;
    const phone = document.getElementById('client-phone').value;
    const status = document.getElementById('client-status').value;
    
    if (id) {
        // Update customer in state
        const index = state.customers.findIndex(c => c.id === id);
        if (index !== -1) {
            state.customers[index] = { ...state.customers[index], name, company, value, email, phone, status };
            addActivity('updated-customer', { name });
        }
    } else {
        // Add new customer
        const newCust = {
            id: `cust-${Date.now()}`,
            name,
            company,
            value,
            email,
            phone,
            status,
            date: new Date().toISOString().split('T')[0]
        };
        state.customers.push(newCust);
        addActivity('added-customer', { name, company });
    }
    
    saveCustomersToStorage();
    closeCustomerModal();
    renderApp();
    showToast('toast-save-success');
}

function deleteCustomer(id) {
    const customer = state.customers.find(c => c.id === id);
    if (!customer) return;
    
    const confirmMessage = state.currentLanguage === 'ar' 
        ? `هل أنت متأكد من حذف العميل "${customer.name}"؟` 
        : `Are you sure you want to delete "${customer.name}"?`;
        
    if (confirm(confirmMessage)) {
        state.customers = state.customers.filter(c => c.id !== id);
        // Also remove associated tasks
        state.tasks = state.tasks.filter(t => t.clientId !== id);
        
        addActivity('deleted-customer', { name: customer.name });
        saveCustomersToStorage();
        saveTasksToStorage();
        renderApp();
        showToast('toast-delete-success');
    }
}

// ==========================================================================
// Task Handling Functions
// ==========================================================================

function handleTaskFormSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('task-title').value;
    const clientId = document.getElementById('task-client').value;
    const dueDate = document.getElementById('task-due-date').value;
    const priority = document.getElementById('task-priority').value;
    
    const newTask = {
        id: `task-${Date.now()}`,
        title,
        clientId,
        dueDate,
        priority,
        completed: false
    };
    
    state.tasks.push(newTask);
    saveTasksToStorage();
    
    addActivity('added-task', { title });
    
    // Reset Form inputs
    document.getElementById('task-create-form').reset();
    
    renderApp();
    showToast('toast-task-added');
}

function toggleTaskComplete(id) {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;
    
    task.completed = !task.completed;
    saveTasksToStorage();
    
    if (task.completed) {
        addActivity('completed-task', { title: task.title });
    }
    
    renderApp();
    showToast('toast-task-updated');
}

function deleteTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id);
    saveTasksToStorage();
    renderApp();
}

// ==========================================================================
// Kanban HTML5 Drag & Drop Functionality
// ==========================================================================

function initKanbanDragEvents() {
    const board = document.querySelector('.kanban-board');
    
    board.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('deal-card')) {
            e.target.classList.add('dragging');
            e.dataTransfer.setData('text/plain', e.target.getAttribute('data-id'));
        }
    });

    board.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('deal-card')) {
            e.target.classList.remove('dragging');
        }
    });

    const columns = document.querySelectorAll('.kanban-cards');
    columns.forEach(column => {
        column.addEventListener('dragover', (e) => {
            e.preventDefault();
            column.classList.add('drag-over');
        });

        column.addEventListener('dragleave', () => {
            column.classList.remove('drag-over');
        });

        column.addEventListener('drop', (e) => {
            e.preventDefault();
            column.classList.remove('drag-over');
            
            const cardId = e.dataTransfer.getData('text/plain');
            const targetStatus = column.parentElement.getAttribute('data-status');
            
            moveDealStage(cardId, targetStatus);
        });
    });
}

function moveDealStage(cardId, newStatus) {
    const customer = state.customers.find(c => c.id === cardId);
    if (!customer) return;
    
    if (customer.status !== newStatus) {
        customer.status = newStatus;
        saveCustomersToStorage();
        
        const translatedStatus = getTranslation(`status-${newStatus}`);
        addActivity('moved-deal', { name: customer.name, status: translatedStatus });
        
        renderApp();
        showToast('toast-deal-moved');
    }
}

// ==========================================================================
// Render App and Tabs logic
// ==========================================================================

function renderApp() {
    // Generate icons
    lucide.createIcons();
    
    if (state.activeTab === 'dashboard') {
        renderDashboard();
    } else if (state.activeTab === 'customers') {
        renderCustomers();
    } else if (state.activeTab === 'deals') {
        renderKanban();
    } else if (state.activeTab === 'tasks') {
        renderTasks();
    }
}

// Render Dashboard
function renderDashboard() {
    // 1. Calculations metrics
    const totalClients = state.customers.length;
    
    // Active deals value is the sum of value of deals that are NOT 'won' or 'lost'
    const activeDeals = state.customers.filter(c => c.status !== 'won' && c.status !== 'lost');
    const totalActiveValue = activeDeals.reduce((sum, c) => sum + c.value, 0);
    
    const wonCount = state.customers.filter(c => c.status === 'won').length;
    const pendingTasksCount = state.tasks.filter(t => !t.completed).length;

    // Format money based on language
    const formattedValue = new Intl.NumberFormat(state.currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(totalActiveValue);

    document.getElementById('metric-clients-count').textContent = totalClients;
    document.getElementById('metric-deals-value').textContent = formattedValue;
    document.getElementById('metric-won-count').textContent = wonCount;
    document.getElementById('metric-tasks-count').textContent = pendingTasksCount;

    // 2. Render activity timeline logs
    const activityContainer = document.getElementById('dashboard-activity-list');
    activityContainer.innerHTML = '';

    if (state.activities.length === 0) {
        activityContainer.innerHTML = `<div class="empty-state"><p>${state.currentLanguage === 'ar' ? 'لا توجد أنشطة مسجلة' : 'No activities recorded'}</p></div>`;
    } else {
        state.activities.forEach(act => {
            const item = document.createElement('div');
            item.className = 'activity-item';
            
            // Icon mapping based on activity type
            let iconName = 'info';
            let iconColorClass = 'bg-blue';
            
            if (act.type.includes('customer')) {
                iconName = 'user';
                iconColorClass = act.type.startsWith('added') ? 'bg-green' : act.type.startsWith('deleted') ? 'bg-red' : 'bg-blue';
            } else if (act.type.includes('task')) {
                iconName = 'check-square';
                iconColorClass = act.type.startsWith('completed') ? 'bg-green' : 'bg-purple';
            } else if (act.type.includes('deal')) {
                iconName = 'trending-up';
                iconColorClass = 'bg-yellow';
            }
            
            const localizedHTMLText = getTranslation(`activity-${act.type}`, act.data);
            
            item.innerHTML = `
                <div class="activity-icon-box ${iconColorClass}">
                    <i data-lucide="${iconName}"></i>
                </div>
                <div class="activity-details">
                    <p class="activity-text">${localizedHTMLText}</p>
                    <span class="activity-time">${act.time}</span>
                </div>
            `;
            activityContainer.appendChild(item);
        });
    }

    // Refresh charts
    initCharts();
    
    // Re-create icons in dynamically injected HTML elements
    lucide.createIcons();
}

// Render Customers List Grid
function renderCustomers() {
    const tableBody = document.getElementById('customers-table-body');
    const emptyState = document.getElementById('customers-empty');
    const searchQuery = document.getElementById('customer-search-input').value.toLowerCase();
    const statusFilter = document.getElementById('customer-status-filter').value;
    
    tableBody.innerHTML = '';
    
    // Filter array
    const filtered = state.customers.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchQuery) || 
                              c.company.toLowerCase().includes(searchQuery) ||
                              c.email.toLowerCase().includes(searchQuery);
                              
        const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
        
        return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        
        filtered.forEach(cust => {
            const tr = document.createElement('tr');
            
            const formattedValue = new Intl.NumberFormat(state.currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0
            }).format(cust.value);

            const statusText = getTranslation(`status-${cust.status}`);
            
            tr.innerHTML = `
                <td>
                    <div style="font-weight: 700;">${cust.name}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">${cust.date}</div>
                </td>
                <td>${cust.company}</td>
                <td>${cust.email}</td>
                <td>${cust.phone}</td>
                <td><strong style="color: #4facfe;">${formattedValue}</strong></td>
                <td><span class="status-badge status-${cust.status}">${statusText}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon edit" onclick="editCustomer('${cust.id}')" title="${state.currentLanguage === 'ar' ? 'تعديل' : 'Edit'}">
                            <i data-lucide="edit"></i>
                        </button>
                        <button class="btn-icon delete" onclick="deleteCustomer('${cust.id}')" title="${state.currentLanguage === 'ar' ? 'حذف' : 'Delete'}">
                            <i data-lucide="trash-2"></i>
                        </button>
                    </div>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }
    
    lucide.createIcons();
}

// Render Kanban board
function renderKanban() {
    const statuses = ['lead', 'contacted', 'proposal', 'won', 'lost'];
    let pipelineSum = 0;
    
    statuses.forEach(status => {
        const container = document.getElementById(`cards-${status}`);
        const countBadge = document.getElementById(`count-${status}`);
        
        container.innerHTML = '';
        const colCustomers = state.customers.filter(c => c.status === status);
        
        countBadge.textContent = colCustomers.length;
        
        colCustomers.forEach(cust => {
            pipelineSum += cust.value;
            
            const card = document.createElement('div');
            card.className = 'deal-card';
            card.setAttribute('draggable', 'true');
            card.setAttribute('data-id', cust.id);
            
            const formattedValue = new Intl.NumberFormat(state.currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0
            }).format(cust.value);

            card.innerHTML = `
                <div class="deal-card-header">
                    <span class="deal-client-name">${cust.name}</span>
                    <div class="action-buttons" style="gap: 2px;">
                        <button class="btn-icon edit" onclick="editCustomer('${cust.id}')" style="width:24px; height:24px; border:none; background:none;">
                            <i data-lucide="edit-3" style="width:14px; height:14px;"></i>
                        </button>
                    </div>
                </div>
                <div class="deal-company">${cust.company}</div>
                <div class="deal-footer">
                    <span class="deal-value">${formattedValue}</span>
                    <span class="deal-date">${cust.date}</span>
                </div>
            `;
            container.appendChild(card);
        });
    });

    const totalPipelineFormatted = new Intl.NumberFormat(state.currentLanguage === 'ar' ? 'ar-SA' : 'en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(pipelineSum);

    document.getElementById('kanban-total-value').textContent = totalPipelineFormatted;
    lucide.createIcons();
}

// Render Tasks Section
function renderTasks() {
    const selectClient = document.getElementById('task-client');
    const container = document.getElementById('tasks-list-container');
    const emptyState = document.getElementById('tasks-empty');
    
    // Clear & populate select options for linked client
    selectClient.innerHTML = `<option value="">-- ${getTranslation("no-associated-client")} --</option>`;
    state.customers.forEach(cust => {
        const option = document.createElement('option');
        option.value = cust.id;
        option.textContent = `${cust.name} (${cust.company})`;
        selectClient.appendChild(option);
    });

    container.innerHTML = '';
    
    // Filter tasks
    const filteredTasks = state.tasks.filter(t => {
        if (state.taskFilter === 'completed') return t.completed;
        if (state.taskFilter === 'pending') return !t.completed;
        return true;
    });

    if (filteredTasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        
        filteredTasks.forEach(task => {
            const client = state.customers.find(c => c.id === task.clientId);
            const clientName = client ? client.name : getTranslation("no-associated-client");
            
            const card = document.createElement('div');
            card.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            const priorityText = getTranslation(`priority-${task.priority}`);
            
            card.innerHTML = `
                <div class="task-checkbox-wrapper">
                    <div class="task-checkbox" onclick="toggleTaskComplete('${task.id}')">
                        <i data-lucide="check"></i>
                    </div>
                </div>
                
                <div class="task-content-wrapper">
                    <div class="task-title-text">${task.title}</div>
                    <div class="task-meta">
                        <div class="task-meta-item">
                            <i data-lucide="user"></i>
                            <span>${clientName}</span>
                        </div>
                        <div class="task-meta-item">
                            <i data-lucide="calendar"></i>
                            <span>${task.dueDate}</span>
                        </div>
                        <span class="priority-badge priority-${task.priority}">${priorityText}</span>
                    </div>
                </div>

                <button class="btn-icon delete" onclick="deleteTask('${task.id}')" title="${state.currentLanguage === 'ar' ? 'حذف' : 'Delete'}">
                    <i data-lucide="trash-2"></i>
                </button>
            `;
            container.appendChild(card);
        });
    }
    
    lucide.createIcons();
}

// Window functions for dynamic buttons
window.editCustomer = function(id) {
    const cust = state.customers.find(c => c.id === id);
    if (cust) {
        openCustomerModal(cust);
    }
};

window.deleteCustomer = deleteCustomer;
window.toggleTaskComplete = toggleTaskComplete;
window.deleteTask = deleteTask;

// ==========================================================================
// Chart.js Configuration
// ==========================================================================

function initCharts() {
    const isRtl = state.currentLanguage === 'ar';
    const textFamily = isRtl ? 'Cairo' : 'Inter';
    const gridColor = 'rgba(255, 255, 255, 0.05)';
    const textLabelColor = '#9ca3af';

    // 1. Sales Growth Chart (Line)
    const salesCtx = document.getElementById('salesChart').getContext('2d');
    
    if (salesChartInstance) {
        salesChartInstance.destroy();
    }
    
    // Compute monthly wins sales
    const monthlySales = {
        'Jan': 15000, 'Feb': 24000, 'Mar': 48000, 'Apr': 35000, 'May': 62000, 'Jun': 89000, 'Jul': 138000
    };
    
    // Make labels localized if Arabic
    const labels = isRtl 
        ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو'] 
        : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

    const salesValues = Object.values(monthlySales);

    // Glowing Gradient for line fill
    const gradient = salesCtx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(79, 172, 254, 0.3)');
    gradient.addColorStop(1, 'rgba(79, 172, 254, 0.0)');

    salesChartInstance = new Chart(salesCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: isRtl ? 'المبيعات ($)' : 'Revenue ($)',
                data: salesValues,
                borderColor: '#4facfe',
                borderWidth: 3,
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#00f2fe',
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(18, 20, 32, 0.9)',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    titleFont: { family: textFamily, size: 13 },
                    bodyFont: { family: textFamily, size: 12 },
                    padding: 10
                }
            },
            scales: {
                x: {
                    grid: { color: gridColor },
                    ticks: { color: textLabelColor, font: { family: textFamily } }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: { color: textLabelColor, font: { family: textFamily } }
                }
            }
        }
    });

    // 2. Deal Distribution Chart (Doughnut)
    const stagesCtx = document.getElementById('stagesChart').getContext('2d');
    
    if (stagesChartInstance) {
        stagesChartInstance.destroy();
    }

    // Get count per status
    const statusCounts = {
        lead: state.customers.filter(c => c.status === 'lead').length,
        contacted: state.customers.filter(c => c.status === 'contacted').length,
        proposal: state.customers.filter(c => c.status === 'proposal').length,
        won: state.customers.filter(c => c.status === 'won').length,
        lost: state.customers.filter(c => c.status === 'lost').length
    };

    const stageLabels = [
        getTranslation('status-lead'),
        getTranslation('status-contacted'),
        getTranslation('status-proposal'),
        getTranslation('status-won'),
        getTranslation('status-lost')
    ];

    stagesChartInstance = new Chart(stagesCtx, {
        type: 'doughnut',
        data: {
            labels: stageLabels,
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: [
                    '#3b82f6', // Lead
                    '#8b5cf6', // Contacted
                    '#f59e0b', // Proposal
                    '#10b981', // Won
                    '#ef4444'  // Lost
                ],
                borderWidth: 0,
                hoverOffset: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textLabelColor,
                        padding: 15,
                        font: { family: textFamily, size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(18, 20, 32, 0.9)',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    titleFont: { family: textFamily, size: 13 },
                    bodyFont: { family: textFamily, size: 12 },
                    padding: 10
                }
            }
        }
    });
}
