// ==========================================================================
// ApexCRM - Customer Portal Client Script
// ==========================================================================

const portalTranslations = {
    ar: {
        "portal-menu-status": "متابعة الصفقة",
        "theme-dark": "المظهر الداكن",
        "theme-light": "المظهر المضيء",
        "btn-logout": "تسجيل الخروج",
        "portal-header-subtitle": "بوابة الخدمات والصفقات التفاعلية الخاصة بالعملاء.",
        "status-lead": "جديد (محتمل)",
        "status-contacted": "تم التواصل",
        "status-proposal": "تقديم عرض",
        "status-won": "تم الفوز بالصفقة 🎉",
        "status-lost": "خسارة الصفقة ⚠️",
        "portal-profile-title": "بيانات ملف العقد",
        "form-label-name": "الاسم بالكامل:",
        "form-label-company": "الشركة / المنشأة:",
        "form-label-email": "البريد الإلكتروني:",
        "form-label-phone": "رقم الجوال:",
        "form-label-value": "قيمة الصفقة المتوقعة:",
        "portal-tasks-title": "خطة العمل والمتابعة",
        "no-tasks-found": "لا توجد خطط عمل معلقة حالياً",
        "portal-feedback-title": "إرسال استفسار أو تعليق للمبيعات",
        "portal-feedback-desc": "اكتب رسالتك وسيتلقى مدير الحساب إشعاراً فورياً في لوحة التحكم للرد عليك في أقرب وقت.",
        "portal-feedback-placeholder": "مثال: يرجى التواصل لتحديد موعد تسليم المشروع أو الاستفسار عن تفاصيل عقد السعر...",
        "portal-btn-send": "إرسال استفسار",
        "toast-feedback-sent": "تم إرسال استفسارك بنجاح لمدير الحساب",
        "priority-low": "منخفضة",
        "priority-medium": "متوسطة",
        "priority-high": "عالية",
        "welcome-back": "أهلاً بك، {name}"
    },
    en: {
        "portal-menu-status": "Deal Tracker",
        "theme-dark": "Dark Theme",
        "theme-light": "Light Theme",
        "btn-logout": "Log Out",
        "portal-header-subtitle": "Interactive client services and deal tracking portal.",
        "status-lead": "Lead (New)",
        "status-contacted": "Contacted",
        "status-proposal": "Proposal Sent",
        "status-won": "Deal Won! 🎉",
        "status-lost": "Deal Closed/Lost ⚠️",
        "portal-profile-title": "Contract Details",
        "form-label-name": "Full Name:",
        "form-label-company": "Company / Organization:",
        "form-label-email": "Email Address:",
        "form-label-phone": "Phone Number:",
        "form-label-value": "Deal Value:",
        "portal-tasks-title": "Milestones & Action Plan",
        "no-tasks-found": "No active tasks at the moment",
        "portal-feedback-title": "Send Sales Inquiry / Feedback",
        "portal-feedback-desc": "Write your message and your account manager will be notified instantly.",
        "portal-feedback-placeholder": "e.g., Please get in touch to schedule a project delivery date...",
        "portal-btn-send": "Send Message",
        "toast-feedback-sent": "Your message was sent to the account manager.",
        "priority-low": "Low",
        "priority-medium": "Medium",
        "priority-high": "High",
        "welcome-back": "Welcome back, {name}"
    }
};

let currentLang = localStorage.getItem('apexcrm_lang') || 'ar';
let currentTheme = localStorage.getItem('apexcrm_theme') || 'dark';
let customerId = sessionStorage.getItem('apexcrm_customer_id');
let customerData = null;

document.addEventListener('DOMContentLoaded', () => {
    // Session Verification
    if (sessionStorage.getItem('apexcrm_role') !== 'customer' || !customerId) {
        window.location.href = 'login.html';
        return;
    }

    applyTheme(currentTheme);
    applyLanguage(currentLang);
    
    // Switchers
    document.getElementById('lang-toggle').addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('apexcrm_lang', currentLang);
        applyLanguage(currentLang);
        renderPortal();
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('apexcrm_theme', currentTheme);
        applyTheme(currentTheme);
    });

    // Feedback submission
    document.getElementById('portal-feedback-form').addEventListener('submit', handleFeedbackSubmit);

    // Logout Action
    document.getElementById('logout-btn').addEventListener('click', () => {
        sessionStorage.clear();
        window.location.href = 'login.html';
    });

    fetchCustomerData();
});

// Fetch Customer and Tasks from API
async function fetchCustomerData() {
    try {
        const response = await fetch(`/api/customer-data/${customerId}`);
        if (!response.ok) throw new Error("Failed to load customer profile");
        
        const data = await response.json();
        if (data.status === 'success') {
            customerData = data.customer;
            customerData.tasks = data.tasks;
            renderPortal();
        }
    } catch (err) {
        console.error("Error loading portal", err);
        alert(currentLang === 'ar' ? 'حدث خطأ أثناء تحميل البيانات من الخادم' : 'An error occurred loading server data');
    }
}

// Render dynamic elements
function renderPortal() {
    if (!customerData) return;

    // Set Welcome Name
    const welcomeTitle = document.getElementById('portal-welcome-title');
    welcomeTitle.textContent = currentLang === 'ar' 
        ? portalTranslations.ar["welcome-back"].replace("{name}", customerData.name)
        : portalTranslations.en["welcome-back"].replace("{name}", customerData.name);

    document.getElementById('portal-user-name').textContent = customerData.name;
    document.getElementById('portal-avatar').textContent = customerData.name.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();

    // Populate Details
    document.getElementById('client-detail-name').textContent = customerData.name;
    document.getElementById('client-detail-company').textContent = customerData.company;
    document.getElementById('client-detail-email').textContent = customerData.email;
    document.getElementById('client-detail-phone').textContent = customerData.phone;

    const formattedValue = new Intl.NumberFormat(currentLang === 'ar' ? 'ar-SA' : 'en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(customerData.value);
    document.getElementById('client-detail-value').textContent = formattedValue;

    // Render Deal Stage Timeline
    renderDealProgress(customerData.status);

    // Render Client Tasks
    renderTasksList(customerData.tasks);

    lucide.createIcons();
}

function renderDealProgress(status) {
    // Reset steps classes
    const steps = ['lead', 'contacted', 'proposal', 'closing'];
    steps.forEach(step => {
        document.getElementById(`step-${step}`).className = 'step-item';
    });

    const progressFill = document.getElementById('progress-line-fill');
    const closingLabel = document.getElementById('closing-step-label');

    // Default label of the final closing stage (Won)
    closingLabel.textContent = getTrans("status-won");
    
    // Status color mapping forWon/Lost final step
    const finalStepCircle = document.querySelector('#step-closing .step-circle');
    finalStepCircle.style.background = '';
    finalStepCircle.style.borderColor = '';
    finalStepCircle.style.color = '';

    if (status === 'lead') {
        document.getElementById('step-lead').classList.add('active');
        progressFill.style.width = '0%';
    } 
    else if (status === 'contacted') {
        document.getElementById('step-lead').classList.add('completed');
        document.getElementById('step-contacted').classList.add('active');
        progressFill.style.width = '33%';
    } 
    else if (status === 'proposal') {
        document.getElementById('step-lead').classList.add('completed');
        document.getElementById('step-contacted').classList.add('completed');
        document.getElementById('step-proposal').classList.add('active');
        progressFill.style.width = '66%';
    } 
    else if (status === 'won') {
        document.getElementById('step-lead').classList.add('completed');
        document.getElementById('step-contacted').classList.add('completed');
        document.getElementById('step-proposal').classList.add('completed');
        document.getElementById('step-closing').classList.add('completed');
        progressFill.style.width = '100%';
    } 
    else if (status === 'lost') {
        document.getElementById('step-lead').classList.add('completed');
        document.getElementById('step-contacted').classList.add('completed');
        document.getElementById('step-proposal').classList.add('completed');
        document.getElementById('step-closing').classList.add('active');
        
        closingLabel.textContent = getTrans("status-lost");
        
        // Red/Danger visual overrides for lost status
        finalStepCircle.style.background = 'rgba(239, 68, 68, 0.15)';
        finalStepCircle.style.borderColor = '#ef4444';
        finalStepCircle.style.color = '#ef4444';
        
        progressFill.style.width = '100%';
    }
}

function renderTasksList(tasks = []) {
    const list = document.getElementById('portal-tasks-list');
    const emptyState = document.getElementById('portal-tasks-empty');
    
    list.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        
        tasks.forEach(task => {
            const item = document.createElement('div');
            item.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            const priorityText = getTrans(`priority-${task.priority}`);

            // Checked indicator
            const checkIcon = task.completed ? 'check-circle' : 'circle';
            
            item.innerHTML = `
                <div class="task-checkbox-wrapper" style="pointer-events: none;">
                    <div class="task-checkbox" style="${task.completed ? 'background: var(--gradient-primary); border-color:transparent;' : ''}">
                        <i data-lucide="${task.completed ? 'check' : 'circle'}" style="${task.completed ? 'opacity:1; transform:scale(1);' : 'color:var(--text-muted);'}"></i>
                    </div>
                </div>
                
                <div class="task-content-wrapper">
                    <div class="task-title-text">${task.title}</div>
                    <div class="task-meta">
                        <div class="task-meta-item">
                            <i data-lucide="calendar"></i>
                            <span>${task.dueDate}</span>
                        </div>
                        <span class="priority-badge priority-${task.priority}">${priorityText}</span>
                    </div>
                </div>
            `;
            list.appendChild(item);
        });
    }
}

async function handleFeedbackSubmit(e) {
    e.preventDefault();
    const txtArea = document.getElementById('feedback-message');
    const msg = txtArea.value.trim();

    if (!msg) return;

    try {
        const response = await fetch('/api/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                clientId: customerId,
                message: msg
            })
        });

        if (response.ok) {
            txtArea.value = '';
            showToast('toast-feedback-sent');
        } else {
            throw new Error("Failed to post message");
        }
    } catch (err) {
        console.error(err);
        alert(currentLang === 'ar' ? 'فشل إرسال التعليق للخادم' : 'Failed to send feedback message.');
    }
}

// Localization utilities
function getTrans(key) {
    return portalTranslations[currentLang][key] || portalTranslations['en'][key] || key;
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

    // Static translations
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = getTrans(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        el.placeholder = getTrans(key);
    });

    // Maintain Theme Text Indicator
    const themeBtnText = document.getElementById('theme-btn-text');
    themeBtnText.textContent = currentTheme === 'dark' ? getTrans('theme-light') : getTrans('theme-dark');
}

function applyTheme(theme) {
    const body = document.body;
    const themeBtnIcon = document.querySelector('#theme-toggle i');
    const themeBtnText = document.getElementById('theme-btn-text');
    
    if (theme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeBtnIcon.setAttribute('data-lucide', 'moon');
        themeBtnText.textContent = getTrans('theme-dark');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeBtnIcon.setAttribute('data-lucide', 'sun');
        themeBtnText.textContent = getTrans('theme-light');
    }
    lucide.createIcons();
}

function showToast(messageKey) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-message');
    
    toastMsg.textContent = getTrans(messageKey);
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}
