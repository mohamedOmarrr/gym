// ==========================================
// 1. Search Input Focus Interaction
// ==========================================
const searchInput = document.querySelector('input[type="text"]');
if (searchInput) {
    const searchContainer = searchInput.parentElement;
    searchInput.addEventListener("focus", () => {
        searchContainer.classList.add("ring-2", "ring-primary/20");
    });
    searchInput.addEventListener("blur", () => {
        searchContainer.classList.remove("ring-2", "ring-primary/20");
    });
}

// ==========================================
// 2. Global Theme Management 
// ==========================================
document.addEventListener("DOMContentLoaded", () => { 
    const themeToggleButtons = document.querySelectorAll('.theme-toggle');
    
    function updateThemeUI() {
        const isDark = localStorage.getItem('color-theme') === 'dark';
        
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }

        themeToggleButtons.forEach(btn => {
            const darkIcon = btn.querySelector('.theme-toggle-dark-icon');
            const lightIcon = btn.querySelector('.theme-toggle-light-icon');
            
            if (isDark) {
               
                if (darkIcon) {
                    darkIcon.style.setProperty('display', 'block', 'important');
                }
                if (lightIcon) {
                    lightIcon.style.setProperty('display', 'none', 'important');
                }
                
                btn.classList.remove('justify-start');
                btn.classList.add('justify-end');
            } else {
                
                if (lightIcon) {
                    lightIcon.style.setProperty('display', 'block', 'important');
                }
                if (darkIcon) {
                    darkIcon.style.setProperty('display', 'none', 'important');
                }
                
                btn.classList.remove('justify-end');
                btn.classList.add('justify-start');
            }
        });
    }
    
    
    updateThemeUI();

  
    themeToggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (document.documentElement.classList.contains('dark')) {
                localStorage.setItem('color-theme', 'light');
            } else {
                localStorage.setItem('color-theme', 'dark');
            }
            updateThemeUI(); 
        });
    });
});
// ==========================================
// 3. DOM Content Loaded Events (Routing)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    
    // Hero Section Animation
    const heroContent = document.querySelector(".hero-gradient > div");
    if (heroContent) {
        heroContent.style.opacity = "0";
        heroContent.style.transform = "translateY(20px)";
        heroContent.style.transition = "all 1s ease-out";
        setTimeout(() => {
            heroContent.style.opacity = "1";
            heroContent.style.transform = "translateY(0)";
        }, 300);
    }

    // JS Routing System
    const sections = document.querySelectorAll('.section');
    const home = document.querySelector('.Main');
    const members = document.querySelector('.Member');
    const sessions = document.querySelector('.Session');
    const plans = document.querySelector('.Plan');
    const trainers = document.querySelector('.Trainer');
    const navs = document.querySelectorAll('nav a');
    const openingDesk = document.querySelector('nav .open-desktop')
    const openingmobile = document.querySelector('nav .open-mobile')

    const activeMobileClasses = ['text-primary', 'dark:text-dark-title', 'font-bold', 'bg-primary-container/10', 'border-t-4', 'pt-3', 'rounded-t-md', 'border-primary', 'dark:border-dark-title'];
    const activeDesktopClasses = ['text-primary', 'dark:text-dark-title', 'font-bold', 'bg-primary-container/10', 'border-r-4', 'border-primary', 'dark:border-dark-title'];
    const inactiveClasses = ['text-on-surface-variant', 'dark:text-dark-sub'];

    function initNav() {
    navs.forEach(link => {
        if (link.classList.contains('active-nav')) {
                link.classList.remove(...inactiveClasses);
                if (link.classList.contains('mobNav')) {
                    link.classList.add(...activeMobileClasses);
                } else {
                    link.classList.add(...activeDesktopClasses);
                }
            }
        });
    }
    initNav();
    navs.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            navs.forEach(n => {
                n.classList.remove(...activeMobileClasses);
                n.classList.remove(...activeDesktopClasses);
                if(n !== e.currentTarget){
                    n.classList.add(...inactiveClasses)
                }
                
            });
            sections.forEach(s => s.classList.remove('active'));
            if (e.currentTarget == openingDesk ){
                openingDesk.classList.remove('text-gray-900', 'dark:text-dark-sub')

            }else{
                openingDesk.classList.add('text-gray-900', 'dark:text-dark-sub')

            }
            

           
            if (e.currentTarget.classList.contains('mobNav')) {
                e.currentTarget.classList.add(...activeMobileClasses);
            } else {
                e.currentTarget.classList.add(...activeDesktopClasses);
            }

            
            const targetId = e.currentTarget.id;
            if (targetId === "home" && home) home.classList.add('active');
            else if (targetId === "member" && members) members.classList.add('active');
            else if (targetId === "session" && sessions) sessions.classList.add('active');
            else if (targetId === "plan" && plans) plans.classList.add('active');
            else if (trainers) trainers.classList.add('active');
        });
    });

    // Active Member Table Filter Buttons
    const filterBtn = document.querySelectorAll('.Member button');
    filterBtn.forEach(filter => {
        filter.addEventListener('click', (e) => {
            filterBtn.forEach(b => b.classList.remove('bg-primary', 'text-on-primary'));
            e.currentTarget.classList.add('bg-primary', 'text-on-primary');
        });
    });

    // Sessions General Filter Buttons
    const filterBtns = document.querySelectorAll('button.px-6.py-2.5.rounded-lg');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-primary', 'text-white');
                b.classList.add('text-on-surface-variant', 'hover:bg-surface-container');
            });
            btn.classList.add('bg-primary', 'text-white');
            btn.classList.remove('text-on-surface-variant', 'hover:bg-surface-container');
        });
    });

    // Bento Cards Hover Effects
    document.querySelectorAll('.bento-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'var(--primary)';
        });
        card.addEventListener('mouseleave', () => {
            if (!card.classList.contains('border-primary') && !card.classList.contains('border-secondary')) {
                card.style.borderColor = '';
            }
        });
    });

    // Bento Items Border Hover Effects
    const bentoItems = document.querySelectorAll('.bento-item');
    bentoItems.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'rgba(0, 62, 199, 0.4)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = '';
        });
    });

    // Buttons Micro-interactions (Scale effect)
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mousedown', () => { button.style.transform = 'scale(0.98)'; });
        button.addEventListener('mouseup', () => { button.style.transform = 'scale(1)'; });
        button.addEventListener('mouseleave', () => { button.style.transform = 'scale(1)'; });
    });
});

// ==========================================
// 4. Modals Functions 
// ==========================================
function openEditModal(planName) {
    const modal = document.getElementById('editModal');
    const container = document.getElementById('modalContainer');
    if(!modal || !container) return;

    document.getElementById('modalPlanName').textContent = planName;
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.add('opacity-100');
        modal.classList.remove('opacity-0');
        container.classList.remove('translate-y-4');
        container.classList.add('translate-y-0');
    }, 10);
}

function closeEditModal() {
    const modal = document.getElementById('editModal');
    const container = document.getElementById('modalContainer');
    if(!modal || !container) return;

    modal.classList.remove('opacity-100');
    modal.classList.add('opacity-0');
    container.classList.remove('translate-y-0');
    container.classList.add('translate-y-4');
    
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

        // Search bar focus effect
        // const searchInput = document.querySelector('input[type="text"]');
        // searchInput.addEventListener('focus', () => {
        //     searchInput.parentElement.classList.add('ring-4', 'ring-primary/10');
        // });
        // searchInput.addEventListener('blur', () => {
        //     searchInput.parentElement.classList.remove('ring-4', 'ring-primary/10');
        // });
 document.addEventListener('DOMContentLoaded', () => {
  const tabsContainer = document.getElementById('members-tabs-container');
  if (!tabsContainer) return;


  const activeClasses = ['bg-primary', 'dark:bg-dark-title', 'text-on-primary', 'dark:text-dark-card', 'rounded-2xl'];
  const inactiveClasses = ['text-slate-600', 'dark:text-dark-sub', 'hover:bg-slate-50', 'dark:hover:bg-neutral-800', 'rounded-lg'];

  tabsContainer.addEventListener('click', (e) => {

    const clickedBtn = e.target.closest('.tab-btn');
    if (!clickedBtn || clickedBtn.getAttribute('data-active') === 'true') return;

    
    const currentActiveBtn = tabsContainer.querySelector('.tab-btn[data-active="true"]');
    if (currentActiveBtn) {
      currentActiveBtn.removeAttribute('data-active');
      currentActiveBtn.classList.remove(...activeClasses);
      currentActiveBtn.classList.add(...inactiveClasses);
    }

    clickedBtn.setAttribute('data-active', 'true');
    clickedBtn.classList.remove(...inactiveClasses);
    clickedBtn.classList.add(...activeClasses);
  });
});

document.addEventListener('DOMContentLoaded', () => {

  const sessionsContainer = document.getElementById('sessions-tabs-container');
  if (sessionsContainer) {

    const activeClasses = ['bg-primary', 'text-white', 'rounded-xl', 'font-bold'];
    const inactiveClasses = ['text-on-surface-variant', 'dark:text-dark-body', 'hover:bg-surface-container', 'dark:hover:bg-dark-container', 'rounded-lg', 'font-medium'];

    sessionsContainer.addEventListener('click', (e) => {
      const clickedBtn = e.target.closest('.session-tab-btn');
      if (!clickedBtn || clickedBtn.getAttribute('data-active') === 'true') return;

      const currentActiveBtn = sessionsContainer.querySelector('.session-tab-btn[data-active="true"]');
      if (currentActiveBtn) {
        currentActiveBtn.removeAttribute('data-active');
        currentActiveBtn.classList.remove(...activeClasses);
        currentActiveBtn.classList.add(...inactiveClasses);
      }

   
      clickedBtn.setAttribute('data-active', 'true');
      clickedBtn.classList.remove(...inactiveClasses);
      clickedBtn.classList.add(...activeClasses);
    });
  }
});

// session's card js 

document.addEventListener('DOMContentLoaded', () => {


    function togglePopupMenu(event, id) {
        event.stopPropagation();
        const currentMenu = document.getElementById(`popupMenu_${id}`);
        
        document.querySelectorAll('.popupMenuClass').forEach(menu => {
          if(menu !== currentMenu) menu.classList.add('hidden');
        });
    
        currentMenu.classList.toggle("hidden");
      }
    

      function openModal(modalId, contentId) {
        
        document.querySelectorAll('.popupMenuClass').forEach(menu => menu.classList.add('hidden'));
        
        const modal = document.getElementById(modalId);
        const content = document.getElementById(contentId);
        modal.classList.remove("hidden");
        setTimeout(() => {
          content.classList.remove("scale-95");
          content.classList.add("scale-100");
        }, 10);
      }
    
      function closeModal(modalId, contentId) {
        const modal = document.getElementById(modalId);
        const content = document.getElementById(contentId);
        content.classList.remove("scale-100");
        content.classList.add("scale-95");
        setTimeout(() => {
          modal.classList.add("hidden");
        }, 150);
      }
    
      // 3. Add Member
      function openAddModal(id) {
        document.getElementById("addMemberSessionId").value = id;
        openModal("addMemberModal", "addModalContent");
      }
    
      // get id to update
      function openUpdateModal(id) {
        document.getElementById("updateSessionId").value = id;
        
        // fitch data from card to update
        document.getElementById("inputTrainer").value = document.getElementById(`cardTrainer_${id}`).innerText;
        document.getElementById("inputLocation").value = document.getElementById(`cardLocation_${id}`).innerText;
        document.getElementById("inputTime").value = document.getElementById(`cardTime_${id}`).innerText;
        
      
        const ampmText = document.getElementById(`cardAmpm_${id}`).innerText.trim();
        document.getElementById("inputAmpm").value = ampmText;
    
        openModal("updateSessionModal", "updateModalContent");
      }
    

      function saveUpdateData() {
        const id = document.getElementById("updateSessionId").value;
        
        document.getElementById(`cardTrainer_${id}`).innerText = document.getElementById("inputTrainer").value;
        document.getElementById(`cardLocation_${id}`).innerText = document.getElementById("inputLocation").value;
        document.getElementById(`cardTime_${id}`).innerText = document.getElementById("inputTime").value;
        document.getElementById(`cardAmpm_${id}`).innerText = document.getElementById("inputAmpm").value;
    
        closeModal("updateSessionModal", "updateModalContent");
      }
    
      // open Delete form
      function openDeleteModal(id) {
        document.getElementById("deleteSessionId").value = id;
        openModal("deleteConfirmModal", "deleteModalContent");
      }
    
      // excute deletion!!!
      function executeDelete() {
        const id = document.getElementById("deleteSessionId").value;
        closeModal("deleteConfirmModal", "deleteModalContent");
        alert(`Session with ID: ${id} Deleted Successfully! (Front-End Simulation)`);
    
      }
    
      //click out !!!!!!!!!!!!!!!!
      document.addEventListener("click", function (e) {
        // close options(update\delete) when click out
        if (!e.target.closest('.popupMenuClass') && !e.target.closest('.menuBtnClass')) {
          document.querySelectorAll('.popupMenuClass').forEach(menu => menu.classList.add('hidden'));
        }
        // close form when click out
        if (e.target === document.getElementById("addMemberModal")) closeModal("addMemberModal", "addModalContent");
        if (e.target === document.getElementById("updateSessionModal")) closeModal("updateSessionModal", "updateModalContent");
        if (e.target === document.getElementById("deleteConfirmModal")) closeModal("deleteConfirmModal", "deleteModalContent");
      });
});


document.addEventListener('DOMContentLoaded', () => {

    // --- 1. الدوال الموحدة لفتح وإغلاق المودالات ---
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.remove('hidden');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            const transformEl = modal.querySelector('.transform');
            if (transformEl) transformEl.classList.remove('scale-95');
        }, 10);
    }
    
    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.add('opacity-0');
        const transformEl = modal.querySelector('.transform');
        if (transformEl) transformEl.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

  
    window.openEditModal = function(planName, currentPrice, currentDuration) {
        document.getElementById('modalPlanTitle').innerText = `Edit ${planName} Plan`;
        document.getElementById('editPlanPrice').value = currentPrice;
        document.getElementById('editPlanDuration').value = currentDuration;
        openModal('editPlanModal');
    }


    window.openAddMemberModal = function(planName) {
        const titleEl = document.getElementById('addMemberTitle');
        if (titleEl) titleEl.innerText = `Add Member to ${planName}`;
        
        const emailInput = document.getElementById('memberEmail');
        if (emailInput) emailInput.value = ''; // تصفير الحقل
        
        openModal('addMemberModal');
    }


    window.openAddSessionModal = function(planName) {
        const titleEl = document.getElementById('addSessionTitle'); 
        if (titleEl) titleEl.innerText = `Add Session to ${planName}`;
        
        const sessionForm = document.getElementById('addSessionForm');
        if (sessionForm) sessionForm.reset(); 
        
        openModal('addSessionModal'); 
    }

    window.openCreatePlanModal = function() {
        const createForm = document.getElementById('createPlanForm');
        if (createForm) createForm.reset();
        openModal('createPlanModal');
    }

    window.toggleArchivePlan = function(button) {
        const planName = button.getAttribute('data-plan');
        const matchingButtons = document.querySelectorAll(`button[data-plan="${planName}"]`);
    
        matchingButtons.forEach(btn => {
            const icon = btn.querySelector('.material-symbols-outlined');
            const text = btn.querySelector('span:not(.material-symbols-outlined)');
            
            if (text && text.innerText === "Archive") {
                text.innerText = "Unarchive";
                if (icon) icon.innerText = "unarchive";
                btn.classList.remove('text-red-600', 'bg-red-50', 'border-red-200');
                btn.classList.add('text-emerald-600', 'bg-emerald-50', 'border-emerald-200');
            } else if (text) {
                text.innerText = "Archive";
                if (icon) icon.innerText = "archive";
                btn.classList.remove('text-emerald-600', 'bg-emerald-50', 'border-emerald-200');
                btn.classList.add('text-red-600', 'bg-red-50', 'border-red-200');
            }
        });
    }

    
    // --- 3. (Submit Event Listeners) ---
    
    // save edit plans
    const editPlanForm = document.getElementById('editPlanForm'); // تأكد أن الفورم تملك هذا الـ ID
    if (editPlanForm) {
        editPlanForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const price = document.getElementById('editPlanPrice').value;
            const duration = document.getElementById('editPlanDuration').value;
            console.log("Saving Plan Changes (Price & Duration Only):", { price, duration });
            closeModal('editPlanModal');
        });
    }

    const addMemberForm = document.getElementById('addMemberForm'); // تأكد من الـ ID في الـ HTML
    if (addMemberForm) {
        addMemberForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('memberEmail').value;
            console.log("Adding Member Email:", email);
            closeModal('addMemberModal');
        });
    }


    const addSessionForm = document.getElementById('addSessionForm');
    if (addSessionForm) {
        addSessionForm.addEventListener('submit', (event) => {
            event.preventDefault();

            console.log("Session Added Successfully");
            closeModal('addSessionModal');
        });
    }


    const createPlanForm = document.getElementById('createPlanForm');
    if (createPlanForm) {
        createPlanForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('newPlanName').value;
            const price = document.getElementById('newPlanPrice').value;
            const duration = document.getElementById('newPlanDuration').value;
            const features = document.getElementById('newPlanFeatures').value.split('\n').filter(f => f.trim() !== '');
            
            console.log("Creating New Plan Data:", { name, price, duration, features });
            closeModal('createPlanModal');
        });
    }

    document.querySelectorAll('[data-close-modal]').forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.fixed');
            if (modal) closeModal(modal.id);
        });
    });
    
    let isArchiveView = false;

    window.toggleArchiveView = function() {
        isArchiveView = !isArchiveView;
        const mainTitle = document.getElementById('pageTitle');
        const toggleBtn = document.getElementById('toggleArchiveViewBtn');
        
        if (isArchiveView) {
            if (mainTitle) mainTitle.innerText = "Archived Plans";
            if (toggleBtn) toggleBtn.innerText = "Active Plans View";
        } else {
            if (mainTitle) mainTitle.innerText = "Membership Plans";
            if (toggleBtn) toggleBtn.innerText = "Archive Plans View";
        }
    }

    

// part that control of hide or show plans when switch archive or active view

const toggleArchiveViewBtn = document.getElementById('toggleArchiveViewBtn');
const plan_cards = document.querySelectorAll('.planCard');

toggleArchiveViewBtn.addEventListener('click', () => {
    
    const isActivePlansView = toggleArchiveViewBtn.textContent.trim() === "Active Plans View";

    plan_cards.forEach(card => {
        
        const archiveSpan = card.querySelector('.archive');
        const statusText = archiveSpan.textContent.trim();

        if (isActivePlansView) {
   
            if (statusText === "Archive") {
                card.classList.add('hidden');
            } else {
                card.classList.remove('hidden');
            }
        } else {
   
            if (statusText === "Archive") {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        }
    });

  
    toggleArchiveViewBtn.textContent = isActivePlansView ? "Archive Plans View" : "Active Plans View";
});
});


document.addEventListener('DOMContentLoaded', () => {

    
});
/**
 * Toggles the visibility of the Specialties dropdown
 */
function toggleDropdown() {
    const dropdown = document.getElementById('specDropdown');
    dropdown.classList.toggle('hidden');
}

/**
 * Handles the opening of the Schedule Modal
 * @param {string} modalId 
 */
function toggleModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.toggle('hidden');
        modal.classList.toggle('flex');
    }
}

// Close dropdown when clicking outside
// window.addEventListener('click', function(e) {
//     const dropdown = document.getElementById('specDropdown');
//     if (!e.target.matches('button') && !dropdown.contains(e.target)) {
//         dropdown.classList.add('hidden');
//     }
// });

// ========================================
// trainer page part
// ========================================
document.addEventListener('DOMContentLoaded', () => {

  // ---------- copy to clipboard ----------
  function copyText(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
      const icon = btn.querySelector('.material-symbols-outlined:last-child');
      const original = icon.textContent;
      icon.textContent = 'check';
      setTimeout(() => icon.textContent = original, 1200);
    });
  }
 
  // ---------- contact popover (tap/click) ----------
  function toggleContact(e, btn) {
    e.stopPropagation();
    const panel = btn.nextElementSibling;
    document.querySelectorAll('.contact-panel').forEach(p => { if (p !== panel) p.classList.add('hidden'); });
    panel.classList.toggle('hidden');
  }
  document.addEventListener('click', () => {
    document.querySelectorAll('.contact-panel').forEach(p => p.classList.add('hidden'));
  });
 
  // ---------- schedule data (replace with a real fetch to your MVC controller) ----------
  const sessionsData = {
    marcus: { name: "Marcus Thorne", sessions: [
      { day: "Monday", date: "06/22/2026", start: "6:00 PM", end: "7:00 PM", location: "Hall A - Downtown Gym", members: 12 },
      { day: "Saturday", date: "06/27/2026", start: "10:00 AM", end: "11:30 AM", location: "Outdoor Court", members: 15 }
    ]},
    elena: { name: "Elena Rodriguez", sessions: [
      { day: "Tuesday", date: "06/23/2026", start: "8:00 AM", end: "9:00 AM", location: "Studio B", members: 10 }
    ]},
    jackson: { name: "Jackson Reed", sessions: [
      { day: "Wednesday", date: "06/24/2026", start: "5:00 PM", end: "6:30 PM", location: "Weight Room", members: 18 }
    ]},
    sarah: { name: "Sarah Chen", sessions: [
      { day: "Friday", date: "06/26/2026", start: "6:30 AM", end: "7:30 AM", location: "Track", members: 7 }
    ]},
    david: { name: "David Vance", sessions: [
      { day: "Thursday", date: "06/25/2026", start: "7:00 PM", end: "8:00 PM", location: "Functional Zone", members: 21 }
    ]}
  };
 
  function openSchedule(trainerId) {
    const data = sessionsData[trainerId];
    if (!data) return;
    document.getElementById('scheduleTrainerName').textContent = `${data.name}'s Schedule`;
    document.getElementById('scheduleList').innerHTML = data.sessions.map(s => `
      <div class="border border-outline-variant/30 rounded-xl p-3 flex flex-col gap-2 bg-surface-container-high/40 dark:bg-dark-main">
        <div class="flex items-center justify-between">
          <span class="font-bold text-sm text-on-surface dark:text-dark-title">${s.day} - ${s.date}</span>
          <span class="text-xs font-medium text-primary dark:text-dark-sub flex items-center gap-1">
            <span class="material-symbols-outlined text-sm">schedule</span>${s.start} - ${s.end}
          </span>
        </div>
        <div class="flex items-center justify-between text-xs text-on-surface-variant dark:text-dark-sub">
          <span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">location_on</span>${s.location}</span>
          <span class="flex items-center gap-1"><span class="material-symbols-outlined text-sm">groups</span>${s.members} members</span>
        </div>
      </div>
    `).join('');
    const overlay = document.getElementById('scheduleOverlay');
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
  }
  function closeSchedule() {
    const overlay = document.getElementById('scheduleOverlay');
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  }
 
  // ---------- Onboard Trainer form ----------
  function openOnboardForm() {
    const overlay = document.getElementById('onboardOverlay');
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
  }
  function closeOnboardForm() {
    const overlay = document.getElementById('onboardOverlay');
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
  }
  function previewPhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = document.getElementById('photoPreview');
      img.src = ev.target.result;
      img.classList.remove('hidden');
      document.getElementById('photoPlaceholder').classList.add('hidden');
    };
    reader.readAsDataURL(file);
  }
  function submitOnboardForm(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    // ---- Demo only: replace this block with a real fetch() POST to your MVC controller ----
    // fetch('/Trainer/Onboard', { method: 'POST', body: formData })
    //   .then(res => res.json())
    //   .then(result => { ... refresh the grid, close the modal ... });
    const summary = Array.from(formData.entries())
      .filter(([k]) => k !== 'photo')
      .map(([k, v]) => `${k}: ${v}`).join('\n');
    alert('Trainer submitted (demo only):\n\n' + summary);
    e.target.reset();
    document.getElementById('photoPreview').classList.add('hidden');
    document.getElementById('photoPlaceholder').classList.remove('hidden');
    closeOnboardForm();
  }
 
  // ---------- Search + specialty filtering ----------
  const wrappers = Array.from(document.querySelectorAll('.trainer-wrapper')).filter(w => w.dataset.name);
  const allSpecialties = [...new Set(wrappers.flatMap(w => w.dataset.specialties.split(',')))].sort();
  let selectedSpecialties = new Set();
 
  // build chips (desktop: scroll sideways with mouse/trackpad, mobile: scroll with finger)
  const chipRow = document.getElementById('chipRow');
  allSpecialties.forEach(spec => {
    const btn = document.createElement('button');
    btn.className = 'chip-btn px-5 py-2 bg-surface-container-high dark:bg-dark-lite text-on-surface-variant dark:text-dark-main rounded-full text-xs whitespace-nowrap';
    btn.textContent = spec;
    btn.onclick = () => setChipFilter(btn, spec);
    chipRow.appendChild(btn);
  });
 
  function setChipFilter(btn, spec) {
    if (spec === null) {
      selectedSpecialties.clear();
    } else if (selectedSpecialties.has(spec)) {
      selectedSpecialties.delete(spec);
    } else {
      selectedSpecialties.add(spec);
    }
    syncChipsWithSelection();
    applyFilters();
  }
  function syncChipsWithSelection() {
    const chips = chipRow.querySelectorAll('.chip-btn');
    chips.forEach(chip => {
      const isAll = chip.textContent.trim() === 'All Trainers';
      const active = isAll ? selectedSpecialties.size === 0 : selectedSpecialties.has(chip.textContent.trim());
      chip.classList.toggle('bg-primary', active);
      chip.classList.toggle('dark:bg-indigo-500', active);
      chip.classList.toggle('text-on-primary', active);
      chip.classList.toggle('dark:text-white', active);
      chip.classList.toggle('font-bold', active);
      chip.classList.toggle('bg-surface-container-high', !active);
      chip.classList.toggle('dark:bg-dark-lite', !active);
      chip.classList.toggle('text-on-surface-variant', !active);
      chip.classList.toggle('dark:text-dark-main', !active);
    });
  }
  function applyFilters() {
    const term = document.getElementById('searchInput').value.trim().toLowerCase();
    let visibleCount = 0;
    wrappers.forEach(w => {
      const name = w.dataset.name.toLowerCase();
      const specs = w.dataset.specialties.split(',');
      const specsLower = w.dataset.specialties.toLowerCase();
      const matchesSearch = term === '' || name.includes(term) || specsLower.includes(term);
      const matchesSpecialty = selectedSpecialties.size === 0 || specs.some(s => selectedSpecialties.has(s));
      const visible = matchesSearch && matchesSpecialty;
      w.classList.toggle('hidden', !visible);
      if (visible) visibleCount++;
    });
    document.getElementById('noResults').classList.toggle('hidden', visibleCount > 0);
  }
  syncChipsWithSelection();
 
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSchedule(); closeOnboardForm(); }
  });
  // expose to window so inline onclick/oninput attributes in the HTML can find them
  window.copyText = copyText;
  window.toggleContact = toggleContact;
  window.openSchedule = openSchedule;
  window.closeSchedule = closeSchedule;
  window.openOnboardForm = openOnboardForm;
  window.closeOnboardForm = closeOnboardForm;
  window.previewPhoto = previewPhoto;
  window.submitOnboardForm = submitOnboardForm;
  window.setChipFilter = setChipFilter;
  window.applyFilters = applyFilters;

});

