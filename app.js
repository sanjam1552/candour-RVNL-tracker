// RVNL Creative & PR Reporting Hub - Core Application Logic
const APP_VERSION = "1.1.0";

// Centralized Clients Configurations
const PR_ONLY_CLIENTS = [
    "Zoom", 
    "Databricks", 
    "DXC", 
    "Delinea", 
    "SUSE", 
    "DEP", 
    "IIIT Hyd", 
    "NIIT University", 
    "NIIT MTS", 
    "Atlassian", 
    "OutSystems", 
    "OVHcloud", 
    "TalentSprint", 
    "Neo4j", 
    "Arup", 
    "WSA", 
    "Tenarai"
];
const SOCIAL_CREATIVE_CLIENTS = ["RVNL", "Dynpro", "8th Sin", "Legrand", "iCode", "Kompact AI", "BT Group", "Candour", "Greenshine Solar"];
const ALL_CLIENTS = [...PR_ONLY_CLIENTS, ...SOCIAL_CREATIVE_CLIENTS];

// Helper to get client full display name
function getClientFullName(client) {
    const names = {
        "RVNL": "Rail Vikas Nigam Limited (RVNL)",
        "Dynpro": "Dynpro",
        "8th Sin": "8th Sin",
        "Zoom": "Zoom Video Communications",
        "Legrand": "Sanjay Motwani Leadership Profiling",
        "iCode": "iCode",
        "Kompact AI": "Kompact AI",
        "BT Group": "BT Group",
        "Candour": "Candour Communications",
        "Greenshine Solar": "Greenshine Solar",
        "Databricks": "Databricks",
        "DXC": "DXC Technology",
        "Delinea": "Delinea",
        "SUSE": "SUSE",
        "DEP": "DEP",
        "IIIT Hyd": "IIIT Hyderabad",
        "LDCS": "Legrand Data Center Solutions (LDCS)",
        "NIIT University": "NIIT University",
        "NIIT MTS": "NIIT Learning Systems",
        "Atlassian": "Atlassian",
        "OutSystems": "OutSystems",
        "Ziroh Labs": "Ziroh Labs",
        "OVHcloud": "OVHcloud",
        "TalentSprint": "TalentSprint",
        "Neo4j": "Neo4j",
        "Arup": "Arup",
        "WSA": "WSA",
        "Tenarai": "Tenarai"
    };
    return names[client] || client;
}

// Helper to get client logo path
function getClientLogo(client) {
    if (client === "RVNL") return "inputs/RVNL (R)logo_vector.png";
    if (client === "Dynpro") return "inputs/dynpro.png";
    if (client === "8th Sin") return "inputs/8th sin.png";
    if (client === "Legrand") return "inputs/ldcs logo.png";
    if (client === "iCode") return "inputs/icode black.png";
    if (client === "Kompact AI") return "inputs/logo kompact-text-shapes-2x.png";
    if (client === "BT Group") return "inputs/BT_Logo_Purple_RGB.png";
    if (client === "Candour") return "inputs/candour logo.png";
    if (client === "Greenshine Solar") return "inputs/Greenshine logo_final.png";
    if (client === "Zoom") return "inputs/Zoom-Logo.png";
    if (client === "Databricks") return "inputs/data bricks.png";
    if (client === "DXC") return "inputs/DXC_tech_logo (2).png";
    if (client === "Delinea") return "inputs/Delinea_logo.png";
    if (client === "SUSE") return "inputs/Suse_logo.png";
    if (client === "DEP") return "inputs/DEP LOGO.png";
    if (client === "IIIT Hyd") return "inputs/IIIT Hyderabad.png";
    if (client === "LDCS") return "inputs/ldcs logo.png";
    if (client === "NIIT University") return "inputs/NIIT_Uni_logo(1).png";
    if (client === "NIIT MTS") return "inputs/NIIT REVISED.png";
    if (client === "Atlassian") return "inputs/Atlassian_logo.png";
    if (client === "OutSystems") return "inputs/Outsystems_logo.png";
    if (client === "Ziroh Labs") return "inputs/Zirohlabs_logo.png";
    if (client === "OVHcloud") return "inputs/Ovh cloud.png";
    if (client === "TalentSprint") return "inputs/talent sprint.jpg";
    if (client === "Neo4j") return "inputs/neo4j.png";
    if (client === "Arup") return "inputs/Arup_logo.png";
    if (client === "Tenarai") return "inputs/Tenarai(1).png";
    return "inputs/candour logo.png";
}

// Format current date to Month Year (e.g. "June 2026")
function getCurrentMonthStr() {
    const options = { month: 'long', year: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
}

// Get current week string based on date (e.g. "Week 1", "Week 2")
function getCurrentWeekStr() {
    const day = new Date().getDate();
    if (day <= 7) return "Week 1";
    if (day <= 14) return "Week 2";
    if (day <= 21) return "Week 3";
    if (day <= 28) return "Week 4";
    return "Week 5";
}

// Get month index and year from string (e.g. "June 2026")
function parseMonthStr(monthStr) {
    if (!monthStr) return null;
    const parts = monthStr.trim().split(/\s+/);
    if (parts.length !== 2) return null;
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const monthIdx = monthNames.indexOf(parts[0]);
    const year = parseInt(parts[1], 10);
    if (monthIdx === -1 || isNaN(year)) return null;
    return { year, month: monthIdx };
}

// Convert month string to numeric value for comparison (Year * 12 + MonthIndex)
function getMonthValue(monthStr) {
    const parsed = parseMonthStr(monthStr);
    if (!parsed) return 0;
    return parsed.year * 12 + parsed.month;
}

// Get helper value for chronological sorting based on publish date (task.date) or week
function getPublishDateValue(task) {
    if (!task) return 0;
    
    // 1. Try parsing task.date as standard date
    if (task.date) {
        const d = new Date(task.date);
        if (!isNaN(d.getTime())) {
            return d.getTime();
        }
        
        // 2. Try extracting day number (e.g. "5th July", "1st July", "2nd july")
        const match = task.date.match(/(\d+)(?:st|nd|rd|th)?/i);
        if (match) {
            const day = parseInt(match[1], 10);
            if (task.month) {
                const parts = task.month.split(" ");
                if (parts.length === 2) {
                    const monthName = parts[0];
                    const year = parseInt(parts[1], 10);
                    const dateStr = `${day} ${monthName} ${year}`;
                    const parsedDate = new Date(dateStr);
                    if (!isNaN(parsedDate.getTime())) {
                        return parsedDate.getTime();
                    }
                }
            }
            return day;
        }
    }
    
    // 3. Fallback to week number
    if (task.week) {
        const matchWeek = task.week.match(/(\d+)/);
        if (matchWeek) {
            return parseInt(matchWeek[1], 10) * 10;
        }
    }
    
    // 4. Fallback to createdAt
    return task.createdAt || 0;
}

// Returns true if the client workspace is PR-only (no Social Media/Creative assets)
function isPROnlyClient(client) {
    return PR_ONLY_CLIENTS.includes(client);
}

// Check if a task is active in a given month (either its month matches, or it is carried forward from a previous month)
function isTaskActiveInMonth(task, selectedMonthStr) {
    if (!task.month) return false;
    if (!selectedMonthStr || selectedMonthStr === 'all') return true;
    
    const taskMonthVal = getMonthValue(task.month);
    const selectedMonthVal = getMonthValue(selectedMonthStr);
    
    if (taskMonthVal === selectedMonthVal) {
        return true;
    }
    
    // Carry forward: task month is before selected month, and status is not Published/Closed and not Not used by client
    if (taskMonthVal < selectedMonthVal) {
        // Do not carry forward if the selected month is in the future relative to the current actual month
        const currentMonthVal = getMonthValue(getCurrentMonthStr());
        if (selectedMonthVal > currentMonthVal) {
            return false;
        }
        return task.status !== "Published/Closed" && task.status !== "Not used by client";
    }
    
    return false;
}

function showCarryForwardConfirm(task, activeMonthStr) {
    return new Promise((resolve) => {
        // Create modal overlay
        const overlay = document.createElement("div");
        overlay.style.position = "fixed";
        overlay.style.top = "0";
        overlay.style.left = "0";
        overlay.style.width = "100vw";
        overlay.style.height = "100vh";
        overlay.style.background = "rgba(15, 23, 42, 0.75)";
        overlay.style.backdropFilter = "blur(12px)";
        overlay.style.webkitBackdropFilter = "blur(12px)";
        overlay.style.zIndex = "100000";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.padding = "20px";
        overlay.style.boxSizing = "border-box";
        overlay.style.opacity = "0";
        overlay.style.transition = "opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1)";

        // Create modal content container
        const content = document.createElement("div");
        content.style.background = "#1e293b"; // Dark theme
        content.style.border = "1px solid rgba(139, 92, 246, 0.2)";
        content.style.boxShadow = "0 25px 50px -12px rgba(0, 0, 0, 0.5)";
        content.style.borderRadius = "16px";
        content.style.padding = "30px";
        content.style.width = "100%";
        content.style.maxWidth = "480px";
        content.style.display = "flex";
        content.style.flexDirection = "column";
        content.style.gap = "20px";
        content.style.color = "#f8fafc";
        content.style.fontFamily = "'Outfit', sans-serif";
        content.style.transform = "scale(0.95)";
        content.style.transition = "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)";

        content.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 16px;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(139, 92, 246, 0.15); display: flex; align-items: center; justify-content: center; color: #a78bfa;">
                    <i class="fa-solid fa-arrow-right-arrow-left" style="font-size: 18px;"></i>
                </div>
                <h3 style="margin: 0; font-size: 18px; font-weight: 600; color: #f8fafc;">${task.client || 'RVNL'} Carry Forward Option</h3>
            </div>
            
            <div style="font-size: 14px; line-height: 1.5; color: #cbd5e1; margin: 8px 0;">
                This is a carried-forward task (originally from <strong>${task.month}</strong>). Since it is being closed, how would you like to assign it?
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 12px;">
                <button id="btn-roll-forward" style="display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 14px 16px; background: rgba(139, 92, 246, 0.1); border: 1px solid rgba(139, 92, 246, 0.3); border-radius: 10px; color: #c084fc; font-weight: 600; text-align: left; cursor: pointer; transition: all 0.2s; border-style: solid;">
                    <div>
                        <div style="font-size: 14px; font-weight: 600;">Roll Forward</div>
                        <div style="font-size: 11px; font-weight: 400; color: #94a3b8; margin-top: 2px;">Show in current month's report (${activeMonthStr})</div>
                    </div>
                    <i class="fa-solid fa-chevron-right" style="font-size: 12px;"></i>
                </button>
                
                <button id="btn-keep-original" style="display: flex; align-items: center; justify-content: space-between; width: 100%; padding: 14px 16px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; color: #f8fafc; font-weight: 600; text-align: left; cursor: pointer; transition: all 0.2s; border-style: solid;">
                    <div>
                        <div style="font-size: 14px; font-weight: 600;">Keep in Original Month</div>
                        <div style="font-size: 11px; font-weight: 400; color: #94a3b8; margin-top: 2px;">Keep in original month's report (${task.month})</div>
                    </div>
                    <i class="fa-solid fa-chevron-right" style="font-size: 12px;"></i>
                </button>
            </div>
            
            <div style="display: flex; justify-content: flex-end; margin-top: 8px;">
                <button id="btn-cancel-modal" style="padding: 8px 16px; background: transparent; border: none; color: #94a3b8; cursor: pointer; font-size: 13px; font-weight: 500; transition: color 0.2s;">
                    Cancel Action
                </button>
            </div>
        `;

        overlay.appendChild(content);
        document.body.appendChild(overlay);

        // Animate in
        requestAnimationFrame(() => {
            overlay.style.opacity = "1";
            content.style.transform = "scale(1)";
        });

        // Hover effects helper
        const btnRoll = content.querySelector("#btn-roll-forward");
        const btnKeep = content.querySelector("#btn-keep-original");
        const btnCancel = content.querySelector("#btn-cancel-modal");

        btnRoll.onmouseover = () => {
            btnRoll.style.background = "rgba(139, 92, 246, 0.18)";
            btnRoll.style.borderColor = "rgba(139, 92, 246, 0.5)";
        };
        btnRoll.onmouseout = () => {
            btnRoll.style.background = "rgba(139, 92, 246, 0.1)";
            btnRoll.style.borderColor = "rgba(139, 92, 246, 0.3)";
        };

        btnKeep.onmouseover = () => {
            btnKeep.style.background = "rgba(255,255,255,0.08)";
            btnKeep.style.borderColor = "rgba(255,255,255,0.15)";
        };
        btnKeep.onmouseout = () => {
            btnKeep.style.background = "rgba(255,255,255,0.03)";
            btnKeep.style.borderColor = "rgba(255,255,255,0.08)";
        };
        
        btnCancel.onmouseover = () => {
            btnCancel.style.color = "#f8fafc";
        };
        btnCancel.onmouseout = () => {
            btnCancel.style.color = "#94a3b8";
        };

        const cleanup = () => {
            overlay.style.opacity = "0";
            content.style.transform = "scale(0.95)";
            setTimeout(() => {
                overlay.remove();
            }, 250);
        };

        btnRoll.onclick = () => {
            cleanup();
            resolve("roll");
        };

        btnKeep.onclick = () => {
            cleanup();
            resolve("keep");
        };

        btnCancel.onclick = () => {
            cleanup();
            resolve("cancel");
        };
    });
}

// Update the month field of a carry-forwarded task if its status transitions to a terminal state
async function updateCarryForwardTaskMonth(task, activeMonthStr) {
    if (!task || !activeMonthStr || activeMonthStr === 'all') return "no-change";
    const taskMonthVal = getMonthValue(task.month);
    const activeMonthVal = getMonthValue(activeMonthStr);
    if (taskMonthVal < activeMonthVal) {
        if (task.status === "Published/Closed" || task.status === "Not used by client") {
            const choice = await showCarryForwardConfirm(task, activeMonthStr);
            if (choice === "cancel") {
                return "cancel";
            }
            if (choice === "keep") {
                return "keep";
            }
            task.month = activeMonthStr;
            return "roll";
        }
    }
    return "no-change";
}


function initToastStyles() {
    if (document.getElementById('toast-container-style')) return;
    const style = document.createElement('style');
    style.id = 'toast-container-style';
    style.innerHTML = `
        #toast-container {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
            pointer-events: none;
        }
        .custom-toast {
            background: #0f172a;
            color: #ffffff;
            padding: 14px 20px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.15), 0 3px 6px rgba(0,0,0,0.1);
            font-family: 'Outfit', sans-serif;
            font-size: 14px;
            min-width: 280px;
            max-width: 380px;
            pointer-events: auto;
            border: 1px solid rgba(255,255,255,0.08);
            transform: translateX(120%);
            opacity: 0;
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s;
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        .custom-toast.show {
            transform: translateX(0);
            opacity: 1;
        }
        .custom-toast.hide {
            transform: translateX(120%);
            opacity: 0;
        }
        .custom-toast-title {
            font-weight: 600;
            color: #f8fafc;
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .custom-toast-body {
            color: #94a3b8;
            font-size: 13px;
            line-height: 1.4;
        }
        .custom-toast-action {
            background: #3b82f6;
            border: none;
            color: white;
            padding: 6px 12px;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            font-size: 12px;
            margin-top: 8px;
            align-self: flex-start;
            transition: background 0.2s;
        }
        .custom-toast-action:hover {
            background: #2563eb;
        }
    `;
    document.head.appendChild(style);
}

function showToast(title, body, duration = 8000, actionCallback = null, actionText = 'Reload') {
    initToastStyles();
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    
    let html = `<div class="custom-toast-title">${title}</div>`;
    html += `<div class="custom-toast-body">${body}</div>`;
    if (actionCallback) {
        html += `<button class="custom-toast-action">${actionText}</button>`;
    }
    toast.innerHTML = html;
    
    if (actionCallback) {
        toast.querySelector('.custom-toast-action').addEventListener('click', () => {
            actionCallback();
        });
    }
    
    container.appendChild(toast);
    
    // Trigger transition
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // Auto dismiss
    if (duration > 0) {
        setTimeout(() => {
            toast.classList.remove('show');
            toast.classList.add('hide');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    }
}

let initialCodeHash = null;

function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return hash.toString();
}

async function checkCodeUpdate() {
    try {
        const response = await fetch(window.location.pathname, {
            headers: { 'Cache-Control': 'no-cache' }
        });
        if (response.ok) {
            const html = await response.text();
            const currentHash = hashString(html);
            if (initialCodeHash === null) {
                initialCodeHash = currentHash;
            } else if (currentHash !== initialCodeHash) {
                showToast(
                    "⚡ New Update Available",
                    `A new version of the app is available. Click reload to update.`,
                    0, // Keep open
                    () => {
                        window.location.reload(true);
                    },
                    "Reload Now"
                );
            }
        }
    } catch (err) {
        console.warn("Failed to check code update:", err);
    }
}



// Application State
const state = {
    localWrites: new Set(),
    isBulkWriting: false,
    pendingNotifications: {},
    tasks: [],
    filteredTasks: [],
    currentPage: 1,
    pageSize: 12,
    activeTab: 'dashboard',
    activeView: 'table',
    activeClient: localStorage.getItem("activeClient") || 'RVNL',
    dashboardMonth: getCurrentMonthStr(),
    settingsPassword: undefined, // undefined: loading, null: no password set, string: password set
    googleSheetSyncUrl: "",
    filters: {
        type: 'all',
        month: getCurrentMonthStr(),
        status: 'all',
        owner: 'all',
        center: 'all',
        search: ''
    },
    charts: {
        trend: null,
        share: null
    },
    activeUploads: new Set(),
    pendingImageFile: null,
    currentTaskPublications: [],
    currentTaskSpokespersons: [],
    currentTaskReferenceLinks: [],
    activeChatDMs: [], // active DM threads (emails)
    chatMessagesCache: {}, // threadId/roomId -> array of messages for instant switching
    currentUser: "",
    currentUserEmail: "",
    activityLogs: [],
    excludedReportTaskIds: new Set(),
    currentReportSmItems: [],
    currentReportPrItems: [],
    draggingPub: false,
    userPermissions: {}, // email -> { client -> "Full"|"ReadOnly"|"None" }
    revokedUsers: [], // lowercased emails permanently removed / blocked
    _configListenerAttached: false,
    trackerMode: 'unified'
};

// Target Date helper for weekly mapping
// Parses strings like "1st Jan", "3rd Feb", "11th Jan", or ISO "2026-09-15" to extract day number
function getWeekFromDateStr(dateStr) {
    if (!dateStr) return "Week 1"; // Default fall back
    let day = 1;
    if (/^\d{4}-\d{1,2}-\d{1,2}/.test(dateStr)) {
        const parts = dateStr.split('-');
        day = parseInt(parts[2], 10);
    } else {
        const numMatch = dateStr.match(/(\d+)/);
        if (!numMatch) return "Week 1";
        day = parseInt(numMatch[1], 10);
    }
    if (day <= 7) return "Week 1";
    if (day <= 14) return "Week 2";
    if (day <= 21) return "Week 3";
    if (day <= 28) return "Week 4";
    return "Week 5";
}

// Parse any date string (ISO, DD/MM/YYYY, "2nd June", "15th Sep 2026", etc.) into a valid Date object
function parseAnyDateStringToDate(dStr, defaultMonthStr) {
    if (!dStr) return null;
    const str = String(dStr).trim();
    if (!str) return null;

    // 1. ISO format: YYYY-MM-DD or YYYY/MM/DD
    const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (isoMatch) {
        const y = parseInt(isoMatch[1], 10);
        const m = parseInt(isoMatch[2], 10) - 1;
        const d = parseInt(isoMatch[3], 10);
        return new Date(y, m, d);
    }

    // 2. DD-MM-YYYY or DD/MM/YYYY
    const dmyMatch = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
    if (dmyMatch) {
        const d = parseInt(dmyMatch[1], 10);
        const m = parseInt(dmyMatch[2], 10) - 1;
        const y = parseInt(dmyMatch[3], 10);
        return new Date(y, m, d);
    }

    // 3. Day + MonthName (e.g. "2nd June", "15th September", "5th June 2026", "2nd june")
    const dayMatch = str.match(/(\d{1,2})(?:st|nd|rd|th)?/i);
    if (dayMatch) {
        const day = parseInt(dayMatch[1], 10);
        const monthNames = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
        const shortMonthNames = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
        
        const lowerStr = str.toLowerCase();
        let foundMonth = -1;
        for (let i = 0; i < 12; i++) {
            if (lowerStr.includes(monthNames[i]) || lowerStr.includes(shortMonthNames[i])) {
                foundMonth = i;
                break;
            }
        }
        
        const yearMatch = str.match(/\b(20\d\d)\b/);
        let year = yearMatch ? parseInt(yearMatch[1], 10) : null;
        
        if (defaultMonthStr) {
            const defParsed = parseMonthStr(defaultMonthStr);
            if (defParsed) {
                if (foundMonth === -1) foundMonth = defParsed.month;
                if (!year) year = defParsed.year;
            }
        }
        
        if (foundMonth !== -1 && year) {
            return new Date(year, foundMonth, day);
        }
    }

    // 4. Standard Date fallback
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
        return parsed;
    }
    return null;
}

// Extract exact date for a task if available
function getTaskExactDate(task, selectedMonthStr) {
    if (!task) return null;
    const taskMonth = task.month || selectedMonthStr;
    
    // Check task.date
    if (task.date) {
        const d = parseAnyDateStringToDate(task.date, taskMonth);
        if (d) return d;
    }
    
    // Check publications if PR
    if (task.publicationsList && task.publicationsList.length > 0) {
        for (const pub of task.publicationsList) {
            if (pub.date) {
                const pd = parseAnyDateStringToDate(pub.date, taskMonth);
                if (pd) return pd;
            }
        }
    }
    
    // Check completionDate
    if (task.completionDate) {
        const cd = parseAnyDateStringToDate(task.completionDate, taskMonth);
        if (cd) return cd;
    }
    
    return null;
}

// Determine if task falls in [fromDateStr, toDateStr]
function isTaskInDateRange(task, fromDateStr, toDateStr, selectedMonthStr) {
    if (!fromDateStr || !toDateStr) return true;
    
    const fromD = new Date(fromDateStr + "T00:00:00");
    const toD = new Date(toDateStr + "T23:59:59");
    if (isNaN(fromD.getTime()) || isNaN(toD.getTime())) return true;
    
    const taskMonth = task.month || selectedMonthStr;

    // 1. If PR update with publications list, check if ANY publication date falls in range
    if (task.publicationsList && task.publicationsList.length > 0) {
        let hasAnyPubDate = false;
        for (const pub of task.publicationsList) {
            if (pub.date) {
                hasAnyPubDate = true;
                const pd = parseAnyDateStringToDate(pub.date, taskMonth);
                if (pd && pd >= fromD && pd <= toD) {
                    return true;
                }
            }
        }
        // Also check task.date if present
        if (task.date) {
            const td = parseAnyDateStringToDate(task.date, taskMonth);
            if (td && td >= fromD && td <= toD) {
                return true;
            }
        }
        if (hasAnyPubDate) {
            return false;
        }
    }
    
    // 2. Check task.date
    if (task.date) {
        const td = parseAnyDateStringToDate(task.date, taskMonth);
        if (td) {
            return td >= fromD && td <= toD;
        }
    }

    // 3. Check completionDate
    if (task.completionDate) {
        const cd = parseAnyDateStringToDate(task.completionDate, taskMonth);
        if (cd) {
            return cd >= fromD && cd <= toD;
        }
    }
    
    // 4. Fallback: If no exact date, check week overlap
    const parsedMonth = parseMonthStr(taskMonth);
    if (parsedMonth) {
        const weekStr = task.week || "Week 1";
        let startDay = 1, endDay = 7;
        if (weekStr === "Week 2") { startDay = 8; endDay = 14; }
        else if (weekStr === "Week 3") { startDay = 15; endDay = 21; }
        else if (weekStr === "Week 4") { startDay = 22; endDay = 28; }
        else if (weekStr === "Week 5") {
            startDay = 29;
            endDay = new Date(parsedMonth.year, parsedMonth.month + 1, 0).getDate();
        } else if (weekStr === "all") {
            startDay = 1;
            endDay = new Date(parsedMonth.year, parsedMonth.month + 1, 0).getDate();
        }
        
        const weekStartD = new Date(parsedMonth.year, parsedMonth.month, startDay, 0, 0, 0);
        const weekEndD = new Date(parsedMonth.year, parsedMonth.month, endDay, 23, 59, 59);
        return weekStartD <= toD && weekEndD >= fromD;
    }
    
    return true;
}

// Format a date range nicely for report headers
function formatDisplayDateRange(fromDateStr, toDateStr, label = "") {
    if (!fromDateStr || !toDateStr) return "";
    const p1 = fromDateStr.split('-');
    const p2 = toDateStr.split('-');
    if (p1.length !== 3 || p2.length !== 3) return `${fromDateStr} to ${toDateStr}`;
    
    const y1 = parseInt(p1[0], 10), m1 = parseInt(p1[1], 10) - 1, d1 = parseInt(p1[2], 10);
    const y2 = parseInt(p2[0], 10), m2 = parseInt(p2[1], 10) - 1, d2 = parseInt(p2[2], 10);
    const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    function ord(n) {
        const j = n % 10, k = n % 100;
        if (j === 1 && k !== 11) return `${n}st`;
        if (j === 2 && k !== 12) return `${n}nd`;
        if (j === 3 && k !== 13) return `${n}rd`;
        return `${n}th`;
    }
    
    let text = "";
    if (y1 === y2 && m1 === m2) {
        text = `${ord(d1)} - ${ord(d2)} ${shortMonths[m1]} ${y1}`;
    } else if (y1 === y2) {
        text = `${ord(d1)} ${shortMonths[m1]} - ${ord(d2)} ${shortMonths[m2]} ${y1}`;
    } else {
        text = `${ord(d1)} ${shortMonths[m1]} ${y1} - ${ord(d2)} ${shortMonths[m2]} ${y2}`;
    }
    
    if (label) {
        return `${text} (${label})`;
    }
    return text;
}

// Synchronize date pickers and week selector in Weekly Report
function syncWeeklyDateInputs(source = "week") {
    const reportMonthEl = document.getElementById("report-month");
    const selectedMonth = reportMonthEl ? reportMonthEl.value : getCurrentMonthStr();
    const parsed = parseMonthStr(selectedMonth);
    if (!parsed) return;
    
    const year = parsed.year;
    const month = parsed.month;
    const lastDay = new Date(year, month + 1, 0).getDate();
    
    function toIso(y, m, d) {
        const mm = String(m + 1).padStart(2, '0');
        const dd = String(d).padStart(2, '0');
        return `${y}-${mm}-${dd}`;
    }
    
    const firstDayIso = toIso(year, month, 1);
    const lastDayIso = toIso(year, month, lastDay);
    
    const now = new Date();
    const todayIso = toIso(now.getFullYear(), now.getMonth(), now.getDate());
    
    const weekSelect = document.getElementById("report-week");
    const fromInput = document.getElementById("report-date-from");
    const toInput = document.getElementById("report-date-to");
    if (!weekSelect || !fromInput || !toInput) return;
    const dateRangeGroup = document.getElementById("report-date-range-group");
    
    if (source === "upToTodayBtn") {
        weekSelect.value = "custom";
        fromInput.value = firstDayIso;
        toInput.value = todayIso;
    } else if (source === "dateInput") {
        weekSelect.value = "custom";
    } else if (source === "week" || source === "month") {
        const currentVal = weekSelect.value;
        if (currentVal === "today") {
            fromInput.value = firstDayIso;
            if (todayIso >= firstDayIso && todayIso <= lastDayIso) {
                toInput.value = todayIso;
            } else if (todayIso > lastDayIso) {
                toInput.value = lastDayIso;
            } else {
                toInput.value = firstDayIso;
            }
        } else if (currentVal === "all") {
            fromInput.value = firstDayIso;
            toInput.value = lastDayIso;
        } else if (currentVal === "Week 1") {
            fromInput.value = firstDayIso;
            toInput.value = toIso(year, month, Math.min(7, lastDay));
        } else if (currentVal === "Week 2") {
            fromInput.value = toIso(year, month, Math.min(8, lastDay));
            toInput.value = toIso(year, month, Math.min(14, lastDay));
        } else if (currentVal === "Week 3") {
            fromInput.value = toIso(year, month, Math.min(15, lastDay));
            toInput.value = toIso(year, month, Math.min(21, lastDay));
        } else if (currentVal === "Week 4") {
            fromInput.value = toIso(year, month, Math.min(22, lastDay));
            toInput.value = toIso(year, month, Math.min(28, lastDay));
        } else if (currentVal === "Week 5") {
            fromInput.value = toIso(year, month, Math.min(29, lastDay));
            toInput.value = lastDayIso;
        } else if (currentVal === "custom") {
            if (!fromInput.value) fromInput.value = firstDayIso;
            if (!toInput.value) toInput.value = lastDayIso;
        }
    }

    if (dateRangeGroup) {
        dateRangeGroup.style.display = (weekSelect.value === "custom") ? "flex" : "none";
    }
}

// Calculate PR deadline status (overdue or remaining days)
function getPRDeadlineStatus(task) {
    if (!task || !task.targetCompletionDate) return null;
    
    // If completed or not used by client, return "Completed" status
    if (task.status === "Published/Closed" || task.status === "Not used by client") {
        return {
            status: "completed",
            text: "Completed",
            days: 0
        };
    }
    
    const targetDate = new Date(task.targetCompletionDate);
    // Strip time portion for comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    targetDate.setHours(0, 0, 0, 0);
    
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
        const overdueDays = Math.abs(diffDays);
        return {
            status: "overdue",
            text: `Overdue by ${overdueDays} day${overdueDays > 1 ? 's' : ''}`,
            days: diffDays
        };
    } else if (diffDays === 0) {
        return {
            status: "pending",
            text: "Due today",
            days: 0
        };
    } else {
        return {
            status: "pending",
            text: `Due in ${diffDays} day${diffDays > 1 ? 's' : ''}`,
            days: diffDays
        };
    }
}

// Format date to local readable format
function getFormattedToday() {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
}

// Calculate total count of publications across a set of tasks (counting items in publicationsList)
function getPRPublicationsCount(tasks) {
    let count = 0;
    tasks.forEach(t => {
        if (t.type === 'PR Update' && t.status === 'Published/Closed') {
            if (t.publicationsList && t.publicationsList.length > 0) {
                count += t.publicationsList.length;
            } else if (t.publication) {
                count += t.publication.split(',').map(s => s.trim()).filter(Boolean).length || 1;
            }
        }
    });
    return count;
}

// Open any image in a new window with proper styling
function viewImageInNewWindow(imageUrl) {
    if (!imageUrl) return;
    const newWin = window.open();
    if (newWin) {
        newWin.document.write(`
            <html>
            <head>
                <title>Media Clipping Preview</title>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
                <style>
                    body {
                        margin: 0;
                        background: #0b0f19;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        min-height: 100vh;
                        overflow: hidden;
                        font-family: 'Inter', sans-serif;
                    }
                    img {
                        max-width: 95%;
                        max-height: 90vh;
                        object-fit: contain;
                        border-radius: 8px;
                        box-shadow: 0 10px 40px rgba(0,0,0,0.5);
                        border: 1px solid rgba(255,255,255,0.05);
                    }
                </style>
            </head>
            <body>
                <img src="${imageUrl}" alt="Media Clipping">
            </body>
            </html>
        `);
        newWin.document.close();
    }
}

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    setupEventListeners();
    
    // Apply saved active client immediately to prevent UI flash
    switchClient(state.activeClient);
    
    initUserSession();
    
    // Set current date in dashboard hero
    document.getElementById("current-time-display").textContent = getFormattedToday();
    document.getElementById("report-meta-date").textContent = getFormattedToday();

    // Set default month selections to current month in UI
    const currentMonth = getCurrentMonthStr();
    const filterMonthEl = document.getElementById("filter-month");
    if (filterMonthEl) filterMonthEl.value = currentMonth;
    const reportMonthEl = document.getElementById("report-month");
    if (reportMonthEl) reportMonthEl.value = currentMonth;
    syncWeeklyDateInputs("week");
    // Initialize hero background waves animation
    initHeroCanvas();
});

// Candour Chromatic Silk Wave animation inside dashboard hero banner (pauses off-tab to save battery)
function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dashboardSec = document.getElementById('dashboard');

    let width = 0;
    let height = 0;

    function resize() {
        if (!canvas.parentNode) return;
        const rect = canvas.parentNode.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            width = rect.width;
            height = rect.height;
            canvas.width = width;
            canvas.height = height;
        }
    }

    resize();
    if (typeof ResizeObserver !== 'undefined' && canvas.parentNode) {
        const ro = new ResizeObserver(resize);
        ro.observe(canvas.parentNode);
    }
    window.addEventListener('resize', resize);

    let offset = 0;
    function draw() {
        const isDashboardVisible = !dashboardSec || dashboardSec.classList.contains('active');
        if (document.hidden || !isDashboardVisible) {
            setTimeout(() => requestAnimationFrame(draw), 400);
            return;
        }

        if (width === 0 || height === 0) {
            resize();
            requestAnimationFrame(draw);
            return;
        }

        ctx.clearRect(0, 0, width, height);
        const linesCount = 18;
        ctx.lineWidth = 1.25;

        for (let i = 0; i < linesCount; i++) {
            ctx.beginPath();
            const phase = offset + (i * 0.075);
            const amplitude = 30 + Math.sin(offset * 0.32 + i * 0.2) * 16;
            const yCenter = height * 0.54 + Math.sin(offset * 0.14 + i * 0.08) * 12;

            const ratio = i / (linesCount - 1);
            const alpha = 0.14 + ratio * 0.24;
            const grad = ctx.createLinearGradient(0, 0, width, 0);
            grad.addColorStop(0, 'rgba(230, 0, 153, 0)');
            grad.addColorStop(0.18, `rgba(230, 0, 153, ${alpha})`);
            grad.addColorStop(0.52, `rgba(255, 59, 141, ${(alpha * 1.15).toFixed(3)})`);
            grad.addColorStop(0.78, `rgba(255, 123, 28, ${alpha})`);
            grad.addColorStop(0.9, `rgba(249, 245, 248, ${(alpha * 0.6).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(255, 123, 28, 0)');
            ctx.strokeStyle = grad;

            for (let x = 0; x <= width; x += 6) {
                const angle = (x / width) * Math.PI * 2 * 1.05 + phase;
                const y = yCenter + Math.sin(angle) * amplitude + Math.cos(angle * 0.45) * (amplitude * 0.38);
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }

        offset += 0.0032;
        requestAnimationFrame(draw);
    }

    draw();
}
// ====================================================
// SYNC STATUS INDICATOR
// ====================================================
function setSyncStatus(status) {
    // status: 'synced' | 'saving' | 'offline' | 'connecting'
    const dot = document.getElementById('sync-dot');
    const text = document.getElementById('sync-status-text');
    if (!dot || !text) return;
    dot.className = 'sync-dot'; // reset classes
    if (status === 'synced') {
        dot.classList.add('sync-dot-green');
        text.textContent = 'Synced';
    } else if (status === 'saving') {
        dot.classList.add('sync-dot-amber');
        text.textContent = 'Saving...';
    } else if (status === 'offline') {
        dot.classList.add('sync-dot-red');
        text.textContent = 'Offline';
    } else {
        dot.classList.add('sync-dot-gray');
        text.textContent = 'Connecting...';
    }
}

// Update preloader progress bar percentage
function setPreloaderProgress(percent) {
    const bar = document.getElementById("preloader-progress-bar");
    if (bar) {
        bar.style.width = `${percent}%`;
    }
}

function hidePreloader() {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";
        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }
}

// Load data from Firestore; migrate localStorage on first run
// Load data from Firestore; migrate localStorage/old structure on first run
async function loadData() {
    setSyncStatus('connecting');
    setPreloaderProgress(20);
    const docRef = db.collection('rvnl_tracker').doc('tasks_store');
    const itemsRef = docRef.collection('items');
    const configRef = db.collection('rvnl_tracker').doc('settings_config');

    try {
        // Fetch global settings password and version from Firestore
        const configSnapshot = await configRef.get();
        setPreloaderProgress(40);
        
        if (configSnapshot.exists) {
            const configData = configSnapshot.data();
            state.settingsPassword = configData.password || null;
            state.googleSheetSyncUrl = configData.googleSheetSyncUrl || "";
            state.userPermissions = configData.userPermissions || {};
            state.revokedUsers = Array.isArray(configData.revokedUsers)
                ? [...new Set(configData.revokedUsers.map(e => String(e).trim().toLowerCase()).filter(Boolean))]
                : [];

            // Immediate lockout if this logged-in account has been revoked
            if (state.currentUserEmail && isUserRevoked(state.currentUserEmail)) {
                enforceRevokedLockout(state.currentUserEmail);
                return;
            }
            
            // Seed defaults only if not already present and never if revoked
            const seedEmails = [
                "sanjam@candour.co.in",
                "lovina@candour.co.in",
                "komal@candour.co.in",
                "stutio2465@gmail.com",
                "eesha@candour.co.in",
                "suvrata@candour.co.in",
                "alka@candour.co.in",
                "durgesh@candour.co.in",
                "puja@candour.co.in",
                "aadrita@candour.co.in",
                "govind@candour.co.in",
                "saloni@candour.co.in",
                "neha@candour.co.in",
                "sanjamcreatives@gmail.com"
            ];
            
            let needsSave = false;
            seedEmails.forEach(e => {
                const lowerEmail = e.toLowerCase();
                if (isUserRevoked(lowerEmail)) return;
                const alreadyExists = Object.keys(state.userPermissions).some(k => k.toLowerCase() === lowerEmail);
                if (!alreadyExists) {
                    state.userPermissions[lowerEmail] = {
                        isAdmin: ADMIN_EMAILS.includes(lowerEmail)
                    };
                    ALL_CLIENTS.forEach(client => {
                        state.userPermissions[lowerEmail][client] = "Full";
                    });
                    needsSave = true;
                }
            });
            
            // Auto register current user email if they just logged in and are missing from the list (never if revoked)
            if (state.currentUserEmail) {
                const currentLower = state.currentUserEmail.toLowerCase();
                if (!isUserRevoked(currentLower)) {
                    const matchedUserKey = Object.keys(state.userPermissions).find(k => k.toLowerCase() === currentLower);
                    if (!matchedUserKey) {
                        const isSuper = ADMIN_EMAILS.includes(currentLower);
                        state.userPermissions[currentLower] = {
                            isAdmin: isSuper
                        };
                        ALL_CLIENTS.forEach(client => {
                            // Super admins get Full access automatically, others default to None (Access Pending)
                            state.userPermissions[currentLower][client] = isSuper ? "Full" : "None";
                        });
                        state.userPermissions[currentLower]["Green Shine Solar"] = isSuper ? "Full" : "None";
                        needsSave = true;
                    }
                }
            }
            
            // Ensure super admins have access to newly added clients
            ALL_CLIENTS.forEach(client => {
                ADMIN_EMAILS.forEach(adminEmail => {
                    const lowerAdmin = adminEmail.toLowerCase();
                    if (state.userPermissions[lowerAdmin] && !state.userPermissions[lowerAdmin][client]) {
                        state.userPermissions[lowerAdmin][client] = "Full";
                        needsSave = true;
                    }
                });
            });
            
            if (needsSave) {
                configRef.update({ userPermissions: state.userPermissions })
                    .catch(err => {
                        if (err && err.code === 'not-found') {
                            return configRef.set({ userPermissions: state.userPermissions }, { merge: true });
                        }
                        console.error("Error saving seeded permissions:", err);
                    });
            }
            
            localStorage.setItem("rvnl_user_permissions", JSON.stringify(state.userPermissions));
            
            // Real-time listener on settings_config so revoked open tabs lock out immediately
            if (!state._configListenerAttached) {
                state._configListenerAttached = true;
                let skipInitialConfigSnapshot = true;
                configRef.onSnapshot(liveSnap => {
                    if (skipInitialConfigSnapshot) {
                        skipInitialConfigSnapshot = false;
                        return;
                    }
                    if (!liveSnap.exists) return;
                    const liveData = liveSnap.data();
                    state.revokedUsers = Array.isArray(liveData.revokedUsers)
                        ? [...new Set(liveData.revokedUsers.map(e => String(e).trim().toLowerCase()).filter(Boolean))]
                        : [];
                    if (liveData.userPermissions) {
                        state.userPermissions = liveData.userPermissions;
                        localStorage.setItem("rvnl_user_permissions", JSON.stringify(state.userPermissions));
                    }
                    if (state.currentUserEmail && isUserRevoked(state.currentUserEmail)) {
                        enforceRevokedLockout(state.currentUserEmail);
                        return;
                    }
                    checkReadOnlyPermissions();
                    if (state.activeTab === 'settings') {
                        renderPermissionsMatrix();
                    }
                }, err => console.warn("Settings listener warning:", err));
            }

            // Refresh Developer Chat side list if loaded
            if (typeof renderChatSidebarList === "function") {
                renderChatSidebarList("");
            }
            
        } else {
            state.settingsPassword = null;
            state.googleSheetSyncUrl = "";
            state.revokedUsers = [];
        }
        
        // Populate Google Sheet Sync UI
        updateGoogleSheetSyncUI();

        // Initialize HTML code update checker and start 5-minute polling interval
        checkCodeUpdate();
        setInterval(checkCodeUpdate, 300000); // Check every 5 minutes (300,000 ms)

        // Database migration completed successfully. Real-time subcollection is active.

        setPreloaderProgress(70);

        // Set up real-time listener on the new subcollection
        let isFirstLoad = true;
        itemsRef.onSnapshot(snapshot => {
            const loadedTasks = [];
            snapshot.forEach(doc => {
                const task = doc.data();
                if (!task.id) task.id = doc.id;
                
                // Normalize status and client schema
                if (!task.client) task.client = "RVNL";
                if (task.client === "Green Shine Solar") {
                    task.client = "Greenshine Solar";
                }
                if (task.image && task.image.startsWith("blob:")) task.image = "";
                
                if (task.status === "In Progress" || task.status === "WIP") task.status = "WIP";
                else if (task.status === "Awaiting Review" || task.status === "Sent for internal approval") task.status = "Sent for internal approval";
                else if (task.status === "Awaiting Approval" || task.status === "Sent to client") task.status = "Sent to client";
                else if (task.status === "Published" || task.status === "Published/Closed") task.status = "Published/Closed";
                else if (task.status === "On Hold" || task.status === "On hold") task.status = "On hold";
                else if (["Not Published", "Not posted by client missed", "Not used by client"].includes(task.status)) {
                    task.status = "Not used by client";
                }
                
                if (task.type === "Social Media" && task.client !== "iCode") {
                    task.subType = "All Platforms";
                }
                
                loadedTasks.push(task);
            });

            // Process changes for Toast notifications if it's not the first load
            if (!isFirstLoad && snapshot.docChanges) {
                snapshot.docChanges().forEach(change => {
                    const task = change.doc.data();
                    const taskId = change.doc.id;
                    if (!task.id) task.id = taskId;
                    
                    // 1. Check if this change was initiated by the local user
                    if (state.localWrites && state.localWrites.has(task.id)) {
                        state.localWrites.delete(task.id);
                        return; // Ignore local actions
                    }
                    if (state.isBulkWriting) {
                        return; // Ignore bulk actions
                    }
                    
                    // 2. Check if user has permission for this client
                    const client = task.client || "RVNL";
                    const hasAccess = getUserClientPermission(state.currentUserEmail, client) !== "None";
                    if (!hasAccess) {
                        return; // No permission, ignore
                    }
                    
                    // 3. Filter by active client (only show if it matches the current workspace)
                    if (client !== state.activeClient) {
                        if (!state.pendingNotifications) state.pendingNotifications = {};
                        if (!state.pendingNotifications[client]) state.pendingNotifications[client] = [];
                        
                        state.pendingNotifications[client].push({
                            type: change.type,
                            title: task.title || 'Untitled'
                        });
                        return; // Not the active workspace, queue and ignore immediate toast
                    }
                    
                    // 4. Trigger Toast Notification
                    if (change.type === 'added') {
                        showToast("➕ Task Added", `"${task.title || 'Untitled'}" was created.`);
                    } else if (change.type === 'modified') {
                        showToast("🔄 Task Updated", `"${task.title || 'Untitled'}" was updated.`);
                    } else if (change.type === 'removed') {
                        showToast("🗑️ Task Deleted", `"${task.title || 'Untitled'}" was deleted.`);
                    }
                });
            }

            state.tasks = loadedTasks;
            
            // Sync to local fallback copy
            localStorage.setItem('rvnl_tracker_data', JSON.stringify(loadedTasks));
            setSyncStatus('synced');

            if (isFirstLoad) {
                isFirstLoad = false;
                populateOwnerFilter();
                populateMonthDropdowns();
                switchClient(state.activeClient);
                
                // Customize switcher modal title on first load to welcome user
                const switcherWelcome = document.getElementById("client-switcher-welcome");
                if (switcherWelcome && state.currentUser) {
                    const name = state.currentUser.trim();
                    const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
                    switcherWelcome.textContent = `Welcome, ${capitalized}!`;
                }
                
                // Open Select Workspace modal by default on first load
                const clientDropdownList = document.getElementById("client-dropdown-list");
                if (clientDropdownList) clientDropdownList.classList.remove("hidden");
                
                setPreloaderProgress(100);
                hidePreloader();
            } else {
                populateOwnerFilter();
                populateMonthDropdowns();
                updateDashboard();
                renderTracker();
            }
        }, err => {
            console.error('Firestore real-time sync error:', err);
            setSyncStatus('offline');
        });

        loadActivityLogs();
        if (state.activeTab === 'settings') {
            checkSettingsPasswordState();
        }
        setTimeout(migrateBase64ImagesToStorage, 2000);

    } catch (err) {
        console.error('Firestore load error:', err);
        setSyncStatus('offline');
        const localData = localStorage.getItem('rvnl_tracker_data');
        if (localData) {
            try { state.tasks = JSON.parse(localData); } catch(e) { state.tasks = [...INITIAL_DATA]; }
        } else {
            state.tasks = [...INITIAL_DATA];
        }
        state.tasks.forEach(task => {
            if (!task.client) task.client = "RVNL";
        });
        
        state.settingsPassword = localStorage.getItem("rvnl_settings_password") || null;
        try {
            state.userPermissions = JSON.parse(localStorage.getItem("rvnl_user_permissions") || "{}");
        } catch(e) {
            state.userPermissions = {};
        }

        const localLogs = localStorage.getItem("rvnl_activity_logs");
        if (localLogs) {
            try { state.activityLogs = JSON.parse(localLogs); } catch(e) { state.activityLogs = []; }
        } else {
            state.activityLogs = [];
        }
        renderActivityLogs();

        populateOwnerFilter();
        populateMonthDropdowns();
        switchClient(state.activeClient);
        
        // Open Select Workspace modal by default on first load
        const clientDropdownList = document.getElementById("client-dropdown-list");
        if (clientDropdownList) clientDropdownList.classList.remove("hidden");
        
        if (state.activeTab === 'settings') {
            checkSettingsPasswordState();
        }
        setPreloaderProgress(100);
        hidePreloader();
    }
}

// Send Telegram log when someone opens the tool
function sendTelegramAlert(email, context = "Admin Panel") {
    if (sessionStorage.getItem(`tg_alert_sent_${context}`)) return;
    
    const BOT_TOKEN = "8990955400:AAE1fd6R6ASL5gtjTUFYEnhL-t9VlmH2gzg";
    const CHAT_ID = "5177384818";
    
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const message = `🔔 *Tool Access Alert*\n\n👤 *User:* ${email}\n💻 *Location:* ${context}\n⏰ *Time:* ${timeStr} (${dateStr})`;
    
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: 'Markdown'
        })
    })
    .then(() => {
        sessionStorage.setItem(`tg_alert_sent_${context}`, "true");
    })
    .catch(err => console.warn("Telegram alert failed:", err));
}

// Initialize User Session with Firebase Email Link (Passwordless) Authentication
function initUserSession() {
    const overlay = document.getElementById("login-modal-overlay");
    const errorMsgEl = document.getElementById("login-error-msg");
    const infoMsgEl = document.getElementById("login-info-msg");
    const displayNameEl = document.getElementById("user-display-name");

    // Check if the current URL is a sign-in link
    if (firebase.auth().isSignInWithEmailLink(window.location.href)) {
        let email = window.localStorage.getItem('emailForSignIn');
        if (!email) {
            email = window.prompt('Please confirm your email address to complete sign in:');
        }
        if (email) {
            if (infoMsgEl) {
                infoMsgEl.textContent = "Verifying email link and logging in...";
                infoMsgEl.style.display = "block";
            }
            firebase.auth().signInWithEmailLink(email, window.location.href)
                .then(() => {
                    window.localStorage.removeItem('emailForSignIn');
                    // Clean up address bar URL instantly
                    window.history.replaceState({}, document.title, window.location.origin + window.location.pathname);
                })
                .catch((error) => {
                    console.error("Error signing in with email link:", error);
                    // Clean up address bar URL on error too to prevent loops
                    window.history.replaceState({}, document.title, window.location.origin + window.location.pathname);
                    if (infoMsgEl) infoMsgEl.style.display = "none";
                    if (errorMsgEl) {
                        errorMsgEl.textContent = `Sign-in link failed or expired: ${error.message}`;
                        errorMsgEl.style.display = "block";
                    }
                });
        } else {
            // If they cancelled the prompt, clean up the address bar anyway
            window.history.replaceState({}, document.title, window.location.origin + window.location.pathname);
        }
    }

    firebase.auth().onAuthStateChanged((user) => {
        if (user) {
            // Verify email domain constraint (case-insensitive)
            const email = user.email || "";
            const clientEmails = ["advisor.media.rail@gmail.com", "prteamrvnl@gmail.com", "prrvnl1@gmail.com", "sanjamcreatives@gmail.com"];
            const greenshineEmails = ["bkt@greenshinesolar.in", "rishabh.singh@greenshinesolar.in", "sanjamanand03@gmail.com"];
            const allowedHubEmails = ["stutio2465@gmail.com", "sajidali.rdec@gmail.com"];
            if (email.toLowerCase().endsWith("@candour.co.in") || allowedHubEmails.includes(email.toLowerCase())) {
                state.currentUser = user.displayName || email.split("@")[0];
                state.currentUserEmail = email.toLowerCase();
                
                // Send Telegram Notification
                sendTelegramAlert(email, "Admin Panel");
                
                // Developer check & personalization
                if (displayNameEl) {
                    const devEmails = ["sanjam@candour.co.in", "stutio2465@gmail.com", "lovina@candour.co.in"];
                    const briefingBtn = document.getElementById("nav-btn-briefing");
                    const resourceHubBtn = document.getElementById("nav-btn-resource-hub");
                    if (devEmails.includes(state.currentUserEmail)) {
                        displayNameEl.innerHTML = `${state.currentUser} <span class="dev-badge"><i class="fa-solid fa-code"></i> Developer</span>`;
                        const devLabSection = document.getElementById("dev-lab-section");
                        if (devLabSection) devLabSection.classList.remove("hidden");
                        if (briefingBtn) briefingBtn.style.display = "";
                        if (resourceHubBtn) resourceHubBtn.style.display = "";
                        
                        // Initialize Developer-Only Chat System
                        initDeveloperChat();
                    } else {
                        displayNameEl.textContent = state.currentUser;
                        if (briefingBtn) briefingBtn.style.display = "none";
                        if (resourceHubBtn) resourceHubBtn.style.display = "none";
                    }
                }
                
                if (overlay) overlay.style.display = "none";
                if (errorMsgEl) errorMsgEl.style.display = "none";
                if (infoMsgEl) infoMsgEl.style.display = "none";
                
                // Safely load data from Firestore now that the session is authenticated
                loadData();
                checkReadOnlyPermissions();
            } else if (clientEmails.includes(email.toLowerCase())) {
                // Redirect RVNL client to RVNL Portal dashboard
                window.location.replace("rvnl-portal.html");
            } else if (greenshineEmails.includes(email.toLowerCase())) {
                // Redirect Greenshine client to Greenshine Portal dashboard
                window.location.replace("greenshine-portal.html");
            } else {
                // Denied domain
                firebase.auth().signOut().then(() => {
                    state.currentUser = "";
                    state.currentUserEmail = "";
                    if (displayNameEl) displayNameEl.textContent = "...";
                    if (overlay) overlay.style.display = "flex";
                    if (errorMsgEl) {
                        errorMsgEl.textContent = `Access Denied: ${email} is unauthorized. Use an authorized account.`;
                        errorMsgEl.style.display = "block";
                    }
                    hidePreloader();
                });
            }
        } else {
            state.currentUser = "";
            if (displayNameEl) displayNameEl.textContent = "...";
            if (overlay) overlay.style.display = "flex";
            hidePreloader();
        }
    });
}

// Load Activity Logs from Firestore
async function loadActivityLogs() {
    const docRef = db.collection('rvnl_tracker').doc('activity_logs_store');
    try {
        const snapshot = await docRef.get();
        if (snapshot.exists && Array.isArray(snapshot.data().logs)) {
            state.activityLogs = snapshot.data().logs;
        } else {
            state.activityLogs = [];
        }
        pruneActivityLogs();
        renderActivityLogs();
    } catch (err) {
        console.error('Error loading activity logs:', err);
    }
}

// Save Activity Logs to Firestore
async function saveActivityLogs() {
    const docRef = db.collection('rvnl_tracker').doc('activity_logs_store');
    try {
        pruneActivityLogs();
        localStorage.setItem("rvnl_activity_logs", JSON.stringify(state.activityLogs));
        await docRef.set({
            logs: state.activityLogs,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        });
        renderActivityLogs();
    } catch (err) {
        console.error('Error saving activity logs:', err);
    }
}

// Prune logs older than 20 days
function pruneActivityLogs() {
    const limitMs = 20 * 24 * 60 * 60 * 1000; // 20 days in ms
    const cutoff = Date.now() - limitMs;
    state.activityLogs = state.activityLogs.filter(log => {
        const timestamp = log.timestamp || 0;
        return timestamp >= cutoff;
    });
}

// Log a new activity
async function logActivity(action, details, client = null) {
    const logEntry = {
        id: generateUUID(),
        user: state.currentUser || "Unknown User",
        action: action, // "created" | "edited" | "deleted"
        details: details,
        client: client,
        timestamp: Date.now()
    };
    state.activityLogs.unshift(logEntry); // add to top
    await saveActivityLogs();
}

// Helper to extract client name from log entry
function getClientFromLog(log) {
    let clientVal = null;
    if (log.client) {
        clientVal = log.client;
    } else if (log.details) {
        const match = log.details.match(/\(([^)]+)\)$/);
        clientVal = match ? match[1].trim() : null;
    }
    if (clientVal === "Green Shine Solar") {
        clientVal = "Greenshine Solar";
    }
    return clientVal;
}

// Render the activity logs timeline inside the Settings tab
function renderActivityLogs() {
    const timeline = document.getElementById("activity-log-timeline");
    if (!timeline) return;
    timeline.innerHTML = "";
    
    if (state.activityLogs.length === 0) {
        timeline.innerHTML = `<p style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 20px 0;">No activities recorded in the last 20 days.</p>`;
        return;
    }
    
    const filterEl = document.getElementById("activity-log-client-filter");
    const selectedClient = filterEl ? filterEl.value : "all";

    let logsToRender = state.activityLogs;
    if (selectedClient !== "all") {
        logsToRender = logsToRender.filter(log => {
            const client = getClientFromLog(log);
            return client === selectedClient;
        });
    }

    if (logsToRender.length === 0) {
        timeline.innerHTML = `<p style="font-size: 13px; color: var(--text-muted); text-align: center; padding: 20px 0;">No activities recorded for ${selectedClient} in the last 20 days.</p>`;
        return;
    }
    
    logsToRender.forEach(log => {
        const div = document.createElement("div");
        div.style.display = "flex";
        div.style.gap = "14px";
        div.style.alignItems = "flex-start";
        div.style.borderBottom = "1px solid var(--border-color)";
        div.style.paddingBottom = "10px";
        div.style.marginTop = "10px";
        
        let iconClass = "fa-solid fa-circle-plus";
        let color = "var(--accent-green)";
        if (log.action === "edited") {
            iconClass = "fa-solid fa-pen-to-square";
            color = "var(--accent-amber)";
        } else if (log.action === "deleted") {
            iconClass = "fa-solid fa-trash-can";
            color = "var(--accent-red)";
        }
        
        const dateStr = new Date(log.timestamp).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        div.innerHTML = `
            <div style="font-size: 16px; color: ${color}; padding-top: 2px;"><i class="${iconClass}"></i></div>
            <div style="flex-grow: 1;">
                <div style="font-size: 13px; font-weight: 600; color: var(--text-primary);">
                    ${log.user} <span style="font-weight: 400; color: var(--text-secondary);">${log.action}</span>
                </div>
                <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                    ${log.details}
                </div>
            </div>
            <div style="font-size: 11px; color: var(--text-muted); white-space: nowrap; padding-top: 3px;">
                ${dateStr}
            </div>
        `;
        timeline.appendChild(div);
    });
}

// Save current state to Firestore
async function saveData(taskOrId = null, isBulkWrite = false) {
    setSyncStatus('saving');
    const docRef = db.collection('rvnl_tracker').doc('tasks_store');
    const itemsRef = docRef.collection('items');

    try {
        if (taskOrId) {
            let taskId = typeof taskOrId === 'string' ? taskOrId : taskOrId.id;
            state.localWrites.add(taskId);
            const task = typeof taskOrId === 'string' ? state.tasks.find(t => t.id === taskOrId) : taskOrId;
            if (task) {
                const taskToSave = { ...task };
                if (taskToSave.image && taskToSave.image.startsWith("blob:")) {
                    taskToSave.image = "";
                }
                await itemsRef.doc(taskId).set(taskToSave);
                
                // Sync to Google Sheet
                syncToGoogleSheet('save', taskToSave);
            }
        } else if (isBulkWrite) {
            state.isBulkWriting = true;
            console.log("Writing all tasks to Firestore subcollection...");
            const tasksToSave = state.tasks.map(task => {
                if (task.image && task.image.startsWith("blob:")) {
                    return { ...task, image: "" };
                }
                return task;
            });
            
            // Delete all existing documents in subcollection first
            const existingSnapshot = await itemsRef.get();
            const deletePromises = [];
            existingSnapshot.forEach(doc => {
                deletePromises.push(itemsRef.doc(doc.id).delete());
            });
            await Promise.all(deletePromises);

            // Write all tasks
            for (let i = 0; i < tasksToSave.length; i++) {
                const task = tasksToSave[i];
                if (!task.id) task.id = generateUUID();
                await itemsRef.doc(task.id).set(task);
            }
        } else {
            console.warn("saveData called without target task and without isBulkWrite=true. Skipping write operation to prevent accidental database wipes.");
        }
        setSyncStatus('synced');
    } catch (err) {
        console.error('Firestore save error:', err);
        setSyncStatus('offline');
        localStorage.setItem('rvnl_tracker_data', JSON.stringify(state.tasks));
    } finally {
        state.isBulkWriting = false;
    }
    // Only recalculate storage stats if user is viewing Settings tab
    // (avoids expensive Firebase Storage network calls on every save)
    if (state.activeTab === 'settings') updateStorageIndicator();
}

// Initialize and Setup Theme Toggle (Dark Mode default) and Color Themes
function initTheme() {
    const activeTheme = localStorage.getItem("rvnl_theme") || "dark";
    document.documentElement.setAttribute("data-theme", activeTheme);
    updateThemeToggleIcon(activeTheme);
    
    const activeColorTheme = localStorage.getItem("rvnl_color_theme") || "default";
    document.documentElement.setAttribute("data-theme-color", activeColorTheme);
    const colorThemeSelect = document.getElementById("color-theme-select");
    if (colorThemeSelect) {
        colorThemeSelect.value = activeColorTheme;
    }
}

function updateThemeToggleIcon(theme) {
    const icon = document.querySelector("#theme-toggle i");
    if (theme === "dark") {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

// Populate the Owner filter dropdown dynamically from available data
function populateOwnerFilter() {
    const owners = new Set();
    const clientTasks = state.tasks.filter(t => (t.client || "RVNL") === state.activeClient);
    clientTasks.forEach(t => {
        if (t.owner && t.owner.trim() !== "" && t.owner.toLowerCase() !== "nan") {
            owners.add(t.owner);
        }
    });

    // Cache check: skip DOM rebuild if the owner list hasn't changed
    const cacheKey = state.activeClient + '|' + Array.from(owners).sort().join('|');
    if (state._ownerFilterCache === cacheKey) return;
    state._ownerFilterCache = cacheKey;
    
    const select = document.getElementById("filter-owner");
    // Clear dynamic options (keep first)
    select.innerHTML = '<option value="all">All Owners</option>';
    
    Array.from(owners).sort().forEach(owner => {
        const option = document.createElement("option");
        option.value = owner;
        option.textContent = owner;
        select.appendChild(option);
    });
}

// Populate Month dropdowns dynamically from existing tasks and the current month
function populateMonthDropdowns() {
    const months = new Set();
    
    // Always add current month, previous month, and next month dynamically
    const today = new Date();
    
    const prevDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
    const prevMonthStr = prevDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    months.add(prevMonthStr);
    
    const currentMonthStr = getCurrentMonthStr();
    months.add(currentMonthStr);
    
    const nextDate = new Date(today.getFullYear(), today.getMonth() + 1, 1);
    const nextMonthStr = nextDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    months.add(nextMonthStr);
    
    // Add months from tasks
    state.tasks.forEach(task => {
        if (task.month && task.month.trim() !== "") {
            months.add(task.month);
        }
    });

    // Cache check: skip DOM rebuild if the month set hasn't changed
    const cacheKey = Array.from(months).sort().join('|');
    if (state._monthDropdownCache === cacheKey) return;
    state._monthDropdownCache = cacheKey;

    const monthOrder = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const sortedMonths = Array.from(months).sort((a, b) => {
        const partsA = a.split(" ");
        const partsB = b.split(" ");
        const monthA = partsA[0];
        const yearA = partsA[1] ? parseInt(partsA[1], 10) : 0;
        const monthB = partsB[0];
        const yearB = partsB[1] ? parseInt(partsB[1], 10) : 0;
        
        if (yearA !== yearB) return yearA - yearB;
        return monthOrder.indexOf(monthA) - monthOrder.indexOf(monthB);
    });

    // Populate #filter-month
    const filterMonth = document.getElementById("filter-month");
    if (filterMonth) {
        const currentVal = filterMonth.value || state.filters.month;
        filterMonth.innerHTML = '<option value="all">All Months</option>';
        sortedMonths.forEach(m => {
            const option = document.createElement("option");
            option.value = m;
            option.textContent = m;
            filterMonth.appendChild(option);
        });
        if (sortedMonths.includes(currentVal)) {
            filterMonth.value = currentVal;
        } else {
            filterMonth.value = currentMonthStr;
            state.filters.month = currentMonthStr;
        }
    }

    // Populate #report-month
    const reportMonth = document.getElementById("report-month");
    if (reportMonth) {
        const currentVal = reportMonth.value;
        reportMonth.innerHTML = '';
        sortedMonths.forEach(m => {
            const option = document.createElement("option");
            option.value = m;
            option.textContent = m;
            reportMonth.appendChild(option);
        });
        if (sortedMonths.includes(currentVal)) {
            reportMonth.value = currentVal;
        } else {
            reportMonth.value = currentMonthStr;
        }
        syncWeeklyDateInputs("month");
    }

    // Populate #report-month-checkboxes
    const reportMonthCheckboxes = document.getElementById("report-month-checkboxes");
    if (reportMonthCheckboxes) {
        reportMonthCheckboxes.innerHTML = '';
        sortedMonths.forEach(m => {
            const label = document.createElement("label");
            label.style.display = "inline-flex";
            label.style.alignItems = "center";
            label.style.gap = "6px";
            label.style.fontSize = "13px";
            label.style.fontWeight = "500";
            label.style.cursor = "pointer";
            label.style.background = "var(--bg-primary)";
            label.style.padding = "6px 12px";
            label.style.borderRadius = "8px";
            label.style.border = "1px solid var(--border-color)";
            label.style.userSelect = "none";
            label.style.color = "var(--text-primary)";

            // Check current month by default
            const isChecked = m === currentMonthStr;
            label.innerHTML = `
                <input type="checkbox" class="report-month-chk" value="${m}" ${isChecked ? 'checked' : ''} style="margin: 0; width: 14px; height: 14px; cursor: pointer;">
                <span>${m}</span>
            `;
            reportMonthCheckboxes.appendChild(label);
        });
    }

    // Populate #dashboard-month
    const dashboardMonth = document.getElementById("dashboard-month");
    if (dashboardMonth) {
        const currentVal = dashboardMonth.value || state.dashboardMonth;
        dashboardMonth.innerHTML = '';
        sortedMonths.forEach(m => {
            const option = document.createElement("option");
            option.value = m;
            option.textContent = m;
            option.style.backgroundColor = "var(--bg-secondary)";
            option.style.color = "var(--text-primary)";
            dashboardMonth.appendChild(option);
        });
        if (sortedMonths.includes(currentVal)) {
            dashboardMonth.value = currentVal;
        } else {
            dashboardMonth.value = currentMonthStr;
            state.dashboardMonth = currentMonthStr;
        }
    }

    // Populate #task-month
    const taskMonth = document.getElementById("task-month");
    if (taskMonth) {
        const currentVal = taskMonth.value;
        taskMonth.innerHTML = '';
        sortedMonths.forEach(m => {
            const option = document.createElement("option");
            option.value = m;
            option.textContent = m;
            taskMonth.appendChild(option);
        });
        if (sortedMonths.includes(currentVal)) {
            taskMonth.value = currentVal;
        } else {
            taskMonth.value = currentMonthStr;
        }
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Prevent leaving page if active uploads are running
    window.addEventListener("beforeunload", (e) => {
        if (state.activeUploads && state.activeUploads.size > 0) {
            e.preventDefault();
            e.returnValue = "Image uploads are currently in progress. If you leave now, your uploads may fail. Are you sure you want to exit?";
            return e.returnValue;
        }
    });

    // 1. Navigation Tab Switching
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const tabName = btn.getAttribute("data-tab");
            switchTab(tabName);
        });
    });

    // 2. View toggling (Table vs Kanban)
    document.getElementById("view-table-btn").addEventListener("click", () => {
        switchView("table");
    });
    document.getElementById("view-kanban-btn").addEventListener("click", () => {
        switchView("kanban");
    });

    // RVNL Tracker View Mode click handlers
    document.querySelectorAll(".rvnl-mode-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".rvnl-mode-btn").forEach(b => {
                b.classList.toggle("active", b === btn);
                if (b === btn) {
                    b.style.color = "var(--accent-blue)";
                } else {
                    b.style.color = "var(--text-secondary)";
                }
            });
            state.trackerMode = btn.getAttribute("data-mode");
            renderTracker();
        });
    });

    // 3. Theme toggle click
    document.getElementById("theme-toggle").addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("rvnl_theme", newTheme);
        updateThemeToggleIcon(newTheme);
        // Redraw charts to align colors
        updateDashboard();
    });

    // 3.5 Color theme select change
    const colorThemeSelect = document.getElementById("color-theme-select");
    if (colorThemeSelect) {
        colorThemeSelect.addEventListener("change", (e) => {
            const selectedColorTheme = e.target.value;
            document.documentElement.setAttribute("data-theme-color", selectedColorTheme);
            localStorage.setItem("rvnl_color_theme", selectedColorTheme);
            // Redraw charts to align colors
            updateDashboard();
        });
    }

    // 4. Global Search Handler
    document.getElementById("global-search").addEventListener("input", (e) => {
        state.filters.search = e.target.value.toLowerCase();
        state.currentPage = 1;
        if (state.filters.search && state.activeTab !== 'tracker') {
            switchTab('tracker');
        } else {
            renderTracker();
        }
    });

    // 5. Track Filter Changes
    document.getElementById("filter-type").addEventListener("change", (e) => {
        state.filters.type = e.target.value;
        state.currentPage = 1;
        renderTracker();
    });
    document.getElementById("filter-month").addEventListener("change", (e) => {
        state.filters.month = e.target.value;
        state.currentPage = 1;
        renderTracker();
    });
    const dashboardMonthSelect = document.getElementById("dashboard-month");
    if (dashboardMonthSelect) {
        dashboardMonthSelect.addEventListener("change", (e) => {
            state.dashboardMonth = e.target.value;
            updateDashboard();
        });
    }
    document.getElementById("filter-status").addEventListener("change", (e) => {
        state.filters.status = e.target.value;
        state.currentPage = 1;
        renderTracker();
    });
    document.getElementById("filter-owner").addEventListener("change", (e) => {
        state.filters.owner = e.target.value;
        state.currentPage = 1;
        renderTracker();
    });
    const filterCenterEl = document.getElementById("filter-center");
    if (filterCenterEl) {
        filterCenterEl.addEventListener("change", (e) => {
            state.filters.center = e.target.value;
            state.currentPage = 1;
            renderTracker();
        });
    }
    document.getElementById("clear-filters-btn").addEventListener("click", resetFilters);

    // Handle pasting images from clipboard inside the drawer
    document.addEventListener("paste", (e) => {
        const overlay = document.getElementById("task-drawer-overlay");
        if (overlay && overlay.classList.contains("active")) {
            const items = (e.clipboardData || e.originalEvent.clipboardData).items;
            for (const item of items) {
                if (item.type.indexOf("image") === 0) {
                    const file = item.getAsFile();
                    if (file) {
                        // Check if focused element or its container is a publication row
                        const activeEl = document.activeElement;
                        const pubRow = activeEl ? activeEl.closest(".pr-pub-row") : null;
                        if (pubRow) {
                            const idxAttr = activeEl.getAttribute("data-index") || pubRow.querySelector("[data-index]").getAttribute("data-index");
                            const idx = parseInt(idxAttr, 10);
                            if (!isNaN(idx)) {
                                handleClipboardPasteForPublication(file, idx, pubRow);
                                e.preventDefault();
                                return;
                            }
                        }

                        // Otherwise, fallback to the main task image preview
                        const name = `clipboard_screenshot_${Date.now()}.jpg`;
                        const clipboardFile = new File([file], name, { type: file.type });
                        const localURL = URL.createObjectURL(clipboardFile);
                        showImagePreview(localURL);
                        
                        const progressOverlay = document.getElementById("main-image-progress-overlay");
                        const progressPercent = document.getElementById("main-image-progress-percent");
                        if (progressOverlay) progressOverlay.classList.remove("hidden");
                        if (progressPercent) progressPercent.textContent = "0%";
                        
                        const uploadId = `main_image_${Date.now()}`;
                        state.activeUploads.add(uploadId);
                        updateDrawerButtonsState();
                        
                        const taskTitle = document.getElementById("task-title").value || "Creative_Asset";
                        const client = state.activeClient || "General";
                        
                        uploadImageToStorage(clipboardFile, client, taskTitle, (progress) => {
                            if (progressPercent) {
                                progressPercent.textContent = `${Math.round(progress)}%`;
                            }
                        }).then((downloadURL) => {
                            const previewBox = document.getElementById("task-image-preview");
                            const previewImg = previewBox.querySelector("img");
                            if (previewImg) previewImg.src = downloadURL;
                            
                            const imgUrlInput = document.getElementById("task-image-url");
                            if (imgUrlInput) imgUrlInput.value = downloadURL;
                        }).catch((err) => {
                            console.error("Main image clipboard upload failed:", err);
                            alert("Clipboard image upload failed: " + err.message);
                            removeImagePreview();
                        }).finally(() => {
                            state.activeUploads.delete(uploadId);
                            if (progressOverlay) progressOverlay.classList.add("hidden");
                            updateDrawerButtonsState();
                        });
                        
                        e.preventDefault();
                        break;
                    }
                }
            }
        }
    });

    // 5.5 Clickable Stat Cards to jump to Unified Tracker
    document.querySelectorAll(".stat-card-clickable").forEach(card => {
        card.addEventListener("click", () => {
            const filterType = card.getAttribute("data-filter-type");
            const filterStatus = card.getAttribute("data-filter-status");
            const selectedMonth = state.dashboardMonth || getCurrentMonthStr();
            
            let finalFilterType = filterType;
            if (state.activeClient === "iCode" && filterType === "Social Media") {
                finalFilterType = "all";
            }

            let finalFilterStatus = filterStatus;
            if ((state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") && filterType === "PR Update") {
                finalFilterStatus = "all";
            }

            // Set filters in state
            state.filters.type = finalFilterType;
            state.filters.status = finalFilterStatus;
            state.filters.month = selectedMonth;
            
            // Sync values to UI inputs
            const filterTypeEl = document.getElementById("filter-type");
            if (filterTypeEl) filterTypeEl.value = finalFilterType;
            
            const filterStatusEl = document.getElementById("filter-status");
            if (filterStatusEl) filterStatusEl.value = finalFilterStatus;
            
            const filterMonthEl = document.getElementById("filter-month");
            if (filterMonthEl) filterMonthEl.value = selectedMonth;
            
            // Go to tracker tab and render
            switchTab("tracker");
            state.currentPage = 1;
            renderTracker();
        });
    });

    // 6. Pagination Navigation
    document.getElementById("prev-page-btn").addEventListener("click", () => {
        if (state.currentPage > 1) {
            state.currentPage--;
            renderTrackerTable();
        }
    });
    document.getElementById("next-page-btn").addEventListener("click", () => {
        const maxPage = Math.ceil(state.filteredTasks.length / state.pageSize);
        if (state.currentPage < maxPage) {
            state.currentPage++;
            renderTrackerTable();
        }
    });

    // 7. Quick Links/Shortcuts on Dashboard
    document.querySelectorAll(".view-all-link").forEach(link => {
        link.addEventListener("click", () => {
            const statusFilter = link.getAttribute("data-filter");
            switchTab("tracker");
            
            // Sync month filter to match current dashboard month
            const selectedMonth = state.dashboardMonth || getCurrentMonthStr();
            state.filters.month = selectedMonth;
            const filterMonthEl = document.getElementById("filter-month");
            if (filterMonthEl) filterMonthEl.value = selectedMonth;

            if (statusFilter === "Published") {
                state.filters.type = "Social Media";
                state.filters.status = "Published/Closed";
                
                const filterTypeEl = document.getElementById("filter-type");
                if (filterTypeEl) filterTypeEl.value = "Social Media";
                
                const filterStatusEl = document.getElementById("filter-status");
                if (filterStatusEl) filterStatusEl.value = "Published/Closed";
            } else if (statusFilter === "In Progress") {
                state.filters.type = "all";
                state.filters.status = "In Progress";
                
                const filterTypeEl = document.getElementById("filter-type");
                if (filterTypeEl) filterTypeEl.value = "all";
                
                const filterStatusEl = document.getElementById("filter-status");
                if (filterStatusEl) filterStatusEl.value = "In Progress";
            } else {
                state.filters.status = statusFilter;
                const filterStatusEl = document.getElementById("filter-status");
                if (filterStatusEl) filterStatusEl.value = statusFilter;
            }
            
            state.currentPage = 1;
            renderTracker();
        });
    });

    // 8. Task Drawer Add/Edit Operations
    document.getElementById("quick-add-btn").addEventListener("click", () => openDrawer());
    document.getElementById("close-drawer-btn").addEventListener("click", closeDrawer);
    document.getElementById("cancel-drawer-btn").addEventListener("click", closeDrawer);
    document.getElementById("task-drawer-overlay").addEventListener("click", (e) => {
        if (e.target === document.getElementById("task-drawer-overlay")) closeDrawer();
    });
    
    // Toggle PR fields on task type selection
    document.getElementById("task-type").addEventListener("change", (e) => {
        togglePRFormFields(e.target.value);
    });

    // Recalculate CPL/CPC on input
    const taskBudgetInput = document.getElementById("task-budget");
    const taskConversionsInput = document.getElementById("task-conversions");
    if (taskBudgetInput) {
        taskBudgetInput.addEventListener("input", updateCplCpcCalculation);
    }
    if (taskConversionsInput) {
        taskConversionsInput.addEventListener("input", updateCplCpcCalculation);
    }

    // Add publication coverage row
    const btnAddPub = document.getElementById("btn-add-publication");
    if (btnAddPub) {
        btnAddPub.addEventListener("click", () => {
            if (!state.currentTaskPublications) {
                state.currentTaskPublications = [];
            }
            state.currentTaskPublications.push({
                id: generateUUID(),
                name: "",
                headline: "",
                link: "",
                image: "",
                date: "",
                coverageType: "",
                journalist: "",
                tier: "",
                sentiment: "",
                syndication: "",
                agencyGenerated: "",
                keyMessages: "",
                _isExpanded: false
            });
            renderDrawerPublications();
        });
    }

    // Add spokesperson row
    const btnAddSpokesperson = document.getElementById("btn-add-spokesperson");
    if (btnAddSpokesperson) {
        btnAddSpokesperson.addEventListener("click", () => {
            if (!state.currentTaskSpokespersons) {
                state.currentTaskSpokespersons = [];
            }
            state.currentTaskSpokespersons.push({
                id: generateUUID(),
                name: ""
            });
            renderDrawerSpokespersons();
        });
    }

    // Add reference link row
    const btnAddRefLink = document.getElementById("btn-add-ref-link");
    if (btnAddRefLink) {
        btnAddRefLink.addEventListener("click", () => {
            if (!state.currentTaskReferenceLinks) {
                state.currentTaskReferenceLinks = [];
            }
            state.currentTaskReferenceLinks.push({
                id: generateUUID(),
                label: "",
                url: ""
            });
            renderDrawerReferenceLinks();
        });
    }

    // Toggle WIP/Approval fields on status selection
    document.getElementById("task-status").addEventListener("change", (e) => {
        toggleWipCommentFields(e.target.value);
    });

    // Handle form submit
    document.getElementById("task-form").addEventListener("submit", handleFormSubmit);

    // Image upload handler
    const imgFileInput = document.getElementById("task-image-file");
    imgFileInput.addEventListener("change", handleImageUpload);
    document.getElementById("remove-preview-img-btn").addEventListener("click", removeImagePreview);

    // 9. Report Generation
    document.getElementById("report-period-type").addEventListener("change", (e) => {
        const weekGroup = document.getElementById("report-week-group");
        const dateRangeGroup = document.getElementById("report-date-range-group");
        const monthSelectContainer = document.getElementById("report-month-select-container");
        const monthCheckboxesContainer = document.getElementById("report-month-checkboxes-container");

        if (e.target.value === "weekly") {
            weekGroup.style.display = "flex";
            if (monthSelectContainer) monthSelectContainer.style.display = "";
            if (monthCheckboxesContainer) monthCheckboxesContainer.style.display = "none";
            syncWeeklyDateInputs("week");
        } else {
            weekGroup.style.display = "none";
            if (dateRangeGroup) dateRangeGroup.style.display = "none";
            if (state.activeClient === "Legrand" || state.activeClient === "LDCS") {
                if (monthSelectContainer) monthSelectContainer.style.display = "none";
                if (monthCheckboxesContainer) monthCheckboxesContainer.style.display = "";
            } else {
                if (monthSelectContainer) monthSelectContainer.style.display = "";
                if (monthCheckboxesContainer) monthCheckboxesContainer.style.display = "none";
            }
        }
        generateReport();
    });

    document.getElementById("report-month").addEventListener("change", () => {
        const periodType = document.getElementById("report-period-type") ? document.getElementById("report-period-type").value : "monthly";
        if (periodType === "weekly") {
            syncWeeklyDateInputs("month");
        }
        generateReport();
    });

    document.getElementById("report-week").addEventListener("change", () => {
        syncWeeklyDateInputs("week");
        generateReport();
    });

    const reportDateFrom = document.getElementById("report-date-from");
    if (reportDateFrom) {
        reportDateFrom.addEventListener("change", () => {
            syncWeeklyDateInputs("dateInput");
            generateReport();
        });
    }

    const reportDateTo = document.getElementById("report-date-to");
    if (reportDateTo) {
        reportDateTo.addEventListener("change", () => {
            syncWeeklyDateInputs("dateInput");
            generateReport();
        });
    }

    const reportBtnUpToToday = document.getElementById("report-btn-up-to-today");
    if (reportBtnUpToToday) {
        reportBtnUpToToday.addEventListener("click", () => {
            syncWeeklyDateInputs("upToTodayBtn");
            generateReport();
        });
    }

    const monthCheckboxes = document.getElementById("report-month-checkboxes");
    if (monthCheckboxes) {
        monthCheckboxes.addEventListener("change", () => {
            generateReport();
        });
    }
    
    document.getElementById("generate-report-btn").addEventListener("click", generateReport);
    document.getElementById("report-clipping-upload").addEventListener("change", handleReportClippingUpload);
    
    const toggleRvnlCover = document.getElementById("toggle-rvnl-cover");
    if (toggleRvnlCover) {
        toggleRvnlCover.addEventListener("change", () => {
            const coverPage = document.getElementById("report-rvnl-cover-page");
            if (coverPage) {
                const periodType = document.getElementById("report-period-type").value;
                if (state.activeClient === "RVNL" && periodType === "monthly" && toggleRvnlCover.checked) {
                    coverPage.style.display = "block";
                } else {
                    coverPage.style.display = "none";
                }
            }
        });
    }
    
    // Real-time status update from Report Builder dropdowns
    document.addEventListener("change", async (e) => {
        if (e.target && e.target.classList.contains("report-status-select")) {
            const taskId = e.target.getAttribute("data-id");
            const newStatus = e.target.value;
            const task = state.tasks.find(t => t.id === taskId);
            if (task) {
                task.status = newStatus;
                await saveData(task);
                showToast(`Status updated to "${newStatus}"`, "success");
                // Re-render report keeping manual row exclusions intact
                generateReport(true);
                // Also sync tracker
                renderTracker();
            }
        }
    });

    // Inline task title editing on report preview
    document.addEventListener("keydown", (e) => {
        const el = e.target;
        if (el && el.classList && el.classList.contains("report-task-title-editable")) {
            if (e.key === "Enter") {
                e.preventDefault();
                el.blur(); // Blur triggers the save logic below
            } else if (e.key === "Escape") {
                e.preventDefault();
                const taskId = el.getAttribute("data-id");
                const task = state.tasks.find(t => t.id === taskId);
                if (task) {
                    el.innerText = task.title || "";
                }
                el.blur();
            }
        }
    });

    document.addEventListener("focusout", async (e) => {
        const el = e.target;
        if (el && el.classList && el.classList.contains("report-task-title-editable")) {
            const taskId = el.getAttribute("data-id");
            const newTitle = el.innerText.trim();
            const task = state.tasks.find(t => t.id === taskId);
            if (task && newTitle && task.title !== newTitle) {
                task.title = newTitle;
                await saveData(task);
                showToast("Task title updated", "success");
                // Keep tracker table/cards in sync
                renderTracker();
            } else if (task && !newTitle) {
                // Revert if cleared completely
                el.innerText = task.title || "";
            }
        }
    });

    const btnRestoreExclusions = document.getElementById("btn-restore-exclusions");
    if (btnRestoreExclusions) {
        btnRestoreExclusions.addEventListener("click", () => {
            clearReportExclusions();
            showToast("Restored all removed tasks to the report", "info");
        });
    }

    document.getElementById("print-report-btn").addEventListener("click", () => {
        const checkbox = document.getElementById("toggle-continuous-page");
        let printStyle = document.getElementById("continuous-print-style");
        
        if (printStyle) {
            printStyle.remove();
        }
        
        if (checkbox && checkbox.checked) {
            const canvas = document.querySelector(".print-report-canvas");
            const heightPx = canvas ? canvas.offsetHeight : 2000;
            // Convert px to mm (1px = 0.264583mm) and add top/bottom margins (approx 40mm)
            const heightMm = Math.ceil(heightPx * 0.264583) + 40; 
            
            printStyle = document.createElement("style");
            printStyle.id = "continuous-print-style";
            printStyle.innerHTML = `
                @media print {
                    @page {
                        size: 210mm ${heightMm}mm;
                        margin: 10mm 15mm;
                    }
                    #report-rvnl-cover-page {
                        page-break-after: avoid !important;
                        break-after: avoid !important;
                        margin-bottom: 20px !important;
                    }
                    .page-break-before {
                        page-break-before: auto !important;
                        break-before: auto !important;
                        margin-top: 20px !important;
                    }
                    .report-pr-group {
                        page-break-inside: auto !important;
                        break-inside: auto !important;
                        page-break-before: auto !important;
                        break-before: auto !important;
                        page-break-after: auto !important;
                        break-after: auto !important;
                    }
                    .report-pub-coverage-card {
                        page-break-inside: auto !important;
                        break-inside: auto !important;
                    }
                    tr {
                        page-break-inside: auto !important;
                        break-inside: auto !important;
                    }
                }
            `;
            document.head.appendChild(printStyle);
        }
        
        window.print();
    });

    const exportPptBtn = document.getElementById("export-ppt-btn");
    if (exportPptBtn) {
        exportPptBtn.addEventListener("click", exportReportToPPT);
    }

    // 10. Backup & Settings Tab Handlers
    document.getElementById("export-db-btn").addEventListener("click", exportDatabase);
    
    const importFileInput = document.getElementById("import-db-file");
    importFileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        const btn = document.getElementById("import-db-btn");
        const fileLabel = document.getElementById("import-file-name");
        
        if (file) {
            fileLabel.textContent = file.name;
            btn.removeAttribute("disabled");
        } else {
            fileLabel.textContent = "No file selected";
            btn.setAttribute("disabled", "true");
        }
    });
    document.getElementById("import-db-btn").addEventListener("click", importDatabase);
    document.getElementById("reset-db-btn").addEventListener("click", resetDatabase);

    // Google Sheet Sync URL Handler
    const saveSyncUrlBtn = document.getElementById("save-sync-url-btn");
    if (saveSyncUrlBtn) {
        saveSyncUrlBtn.addEventListener("click", async () => {
            const urlInput = document.getElementById("sheet-sync-url");
            const url = urlInput ? urlInput.value.trim() : "";
            setSyncStatus('saving');
            try {
                state.googleSheetSyncUrl = url;
                await db.collection('rvnl_tracker').doc('settings_config').set({
                    googleSheetSyncUrl: url,
                    lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });
                setSyncStatus('synced');
                alert("Google Sheet Sync URL saved successfully!");
                updateGoogleSheetSyncUI();
            } catch (err) {
                console.error("Error saving sync URL:", err);
                alert("Failed to save Sync URL to database.");
                setSyncStatus('offline');
            }
        });
    }

    const cleanupStorageBtn = document.getElementById("cleanup-storage-btn");
    if (cleanupStorageBtn) {
        cleanupStorageBtn.addEventListener("click", cleanupOrphanedImages);
    }

    // Restore local localStorage data → Firestore
    const restoreLocalBtn = document.getElementById("restore-local-btn");
    if (restoreLocalBtn) {
        restoreLocalBtn.addEventListener("click", restoreLocalBackup);
    }

    const logClientFilter = document.getElementById("activity-log-client-filter");
    if (logClientFilter) {
        logClientFilter.addEventListener("change", renderActivityLogs);
    }

    // Tab Access Lock listeners
    const unlockBtn = document.getElementById("unlock-settings-btn");
    if (unlockBtn) unlockBtn.addEventListener("click", handleSettingsUnlockSubmit);
    
    const passInput = document.getElementById("settings-password-input");
    if (passInput) {
        passInput.addEventListener("keypress", (e) => {
            if (e.key === 'Enter') handleSettingsUnlockSubmit();
        });
    }
    
    const updatePassBtn = document.getElementById("update-password-btn");
    if (updatePassBtn) updatePassBtn.addEventListener("click", handleUpdatePassword);
    
    const removePassBtn = document.getElementById("remove-password-btn");
    if (removePassBtn) removePassBtn.addEventListener("click", handleRemovePassword);

    // User Access Matrix listeners
    const addUserPermBtn = document.getElementById("add-user-permission-btn");
    if (addUserPermBtn) {
        addUserPermBtn.addEventListener("click", handleAddUserPermission);
    }
    const savePermsBtn = document.getElementById("save-permissions-btn");
    if (savePermsBtn) {
        savePermsBtn.addEventListener("click", handleSavePermissions);
    }
    const searchPermsInput = document.getElementById("permissions-search");
    if (searchPermsInput) {
        searchPermsInput.addEventListener("input", renderPermissionsMatrix);
    }

    // Permissions Drawer Event Listeners
    const permissionsBody = document.getElementById("permissions-matrix-body");
    if (permissionsBody) {
        permissionsBody.addEventListener("click", (e) => {
            const btn = e.target.closest(".edit-permissions-btn");
            if (btn) {
                const user = btn.getAttribute("data-user");
                openPermissionsDrawer(user);
            }
        });
    }

    document.getElementById("close-permissions-drawer-btn")?.addEventListener("click", closePermissionsDrawer);
    document.getElementById("cancel-permissions-drawer-btn")?.addEventListener("click", closePermissionsDrawer);
    document.getElementById("permissions-drawer-overlay")?.addEventListener("click", (e) => {
        if (e.target === document.getElementById("permissions-drawer-overlay")) {
            closePermissionsDrawer();
        }
    });

    document.getElementById("permissions-drawer-search")?.addEventListener("input", (e) => {
        renderPermissionsDrawerGrid(e.target.value);
    });

    document.getElementById("save-permissions-drawer-btn")?.addEventListener("click", async () => {
        if (!state.editingPermissionUser) return;
        
        const targetUser = state.editingPermissionUser;
        const lowerTarget = targetUser.toLowerCase();
        const matchedKey = Object.keys(state.userPermissions || {}).find(k => k.toLowerCase() === lowerTarget) || targetUser;
        
        state.userPermissions[matchedKey] = {
            ...(state.userPermissions[matchedKey] || {}),
            ...state.editingPermissionsTemp
        };
        
        // Ensure Greenshine Solar and Green Shine Solar aliases stay in sync
        if (state.editingPermissionsTemp["Greenshine Solar"]) {
            state.userPermissions[matchedKey]["Green Shine Solar"] = state.editingPermissionsTemp["Greenshine Solar"];
        }
        
        closePermissionsDrawer();
        await handleSavePermissions();
    });

    document.getElementById("btn-grant-full-pr")?.addEventListener("click", () => {
        if (!state.editingPermissionsTemp) return;
        PR_ONLY_CLIENTS.forEach(client => {
            state.editingPermissionsTemp[client] = "Full";
        });
        renderPermissionsDrawerGrid(document.getElementById("permissions-drawer-search")?.value || "");
    });
    
    document.getElementById("btn-grant-full-social")?.addEventListener("click", () => {
        if (!state.editingPermissionsTemp) return;
        SOCIAL_CREATIVE_CLIENTS.forEach(client => {
            state.editingPermissionsTemp[client] = "Full";
        });
        renderPermissionsDrawerGrid(document.getElementById("permissions-drawer-search")?.value || "");
    });
    
    document.getElementById("btn-revoke-all-access")?.addEventListener("click", () => {
        if (!state.editingPermissionsTemp) return;
        ALL_CLIENTS.forEach(client => {
            state.editingPermissionsTemp[client] = "None";
        });
        renderPermissionsDrawerGrid(document.getElementById("permissions-drawer-search")?.value || "");
    });

    // 11. API Key & AI Narrative Handlers
    const saveApiKeyBtn = document.getElementById("save-api-key-btn");
    if (saveApiKeyBtn) {
        saveApiKeyBtn.addEventListener("click", () => {
            const keyInput = document.getElementById("gemini-api-key");
            const key = keyInput.value.trim();
            if (key) {
                if (key.includes("•••")) {
                    alert("Please enter a new API key or clear it. The masked dots cannot be saved.");
                    return;
                }
                localStorage.setItem("rvnl_gemini_key", key);
                alert("Gemini API Key saved successfully!");
                updateApiKeyStatus();
                generateReport(); // refresh narrative btn visibility
            } else {
                localStorage.removeItem("rvnl_gemini_key");
                alert("Gemini API Key cleared.");
                updateApiKeyStatus();
                generateReport();
            }
        });
    }
    


    // Apply narrative edit handler
    const applyNarrativeBtn = document.getElementById("btn-apply-narrative");
    if (applyNarrativeBtn) {
        applyNarrativeBtn.addEventListener("click", () => {
            const textarea = document.getElementById("edit-report-narrative");
            const preview = document.getElementById("report-narrative-text");
            if (textarea && preview) {
                preview.textContent = textarea.value;
                alert("Narrative updated in report preview!");
            }
        });
    }

    // Generate narrative with AI handler
    const aiNarrativeBtn = document.getElementById("btn-generate-narrative-ai");
    if (aiNarrativeBtn) {
        aiNarrativeBtn.addEventListener("click", handleAiNarrativeGeneration);
    }
    
    // Daily Briefing event listeners
    const btnRunBriefing = document.getElementById("btn-run-briefing");
    if (btnRunBriefing) {
        btnRunBriefing.addEventListener("click", handleRunBriefing);
    }
    const btnClearBriefing = document.getElementById("btn-clear-briefing");
    if (btnClearBriefing) {
        btnClearBriefing.addEventListener("click", handleClearBriefing);
    }
    const briefingStartDateInput = document.getElementById("briefing-start-date");
    const briefingEndDateInput = document.getElementById("briefing-end-date");
    if (briefingStartDateInput) {
        briefingStartDateInput.addEventListener("change", updateBriefingTimeRangeLabel);
    }
    if (briefingEndDateInput) {
        briefingEndDateInput.addEventListener("change", updateBriefingTimeRangeLabel);
    }
    // Client Switcher Switch Click Handler
    const clientSelectorBtn = document.getElementById("client-selector-btn");
    const clientDropdownList = document.getElementById("client-dropdown-list");
    if (clientSelectorBtn && clientDropdownList) {
        clientSelectorBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const switcherWelcome = document.getElementById("client-switcher-welcome");
            if (switcherWelcome) {
                switcherWelcome.textContent = "Select Workspace";
            }
            clientDropdownList.classList.toggle("hidden");
            // Render switcher dynamically when opened
            renderClientSwitcher(document.getElementById("client-switcher-search")?.value || "");
        });
        
        // Close modal when clicking the close button
        const closeBtn = document.getElementById("close-client-switcher-btn");
        if (closeBtn) {
            closeBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                clientDropdownList.classList.add("hidden");
            });
        }

        // Close modal when clicking on the overlay background itself
        clientDropdownList.addEventListener("click", (e) => {
            if (e.target === clientDropdownList) {
                clientDropdownList.classList.add("hidden");
            }
        });

        // Search Input change listener
        const switcherSearch = document.getElementById("client-switcher-search");
        if (switcherSearch) {
            switcherSearch.addEventListener("input", (e) => {
                renderClientSwitcher(e.target.value);
            });
        }

        // Studio shortcuts: Cmd/Ctrl+K (global search), Cmd/Ctrl+J (workspace switcher), Escape (close switcher)
        document.addEventListener("keydown", (e) => {
            const isMod = e.metaKey || e.ctrlKey;
            const key = (e.key || "").toLowerCase();
            if (isMod && key === "k") {
                e.preventDefault();
                const searchEl = document.getElementById("global-search");
                if (searchEl) {
                    searchEl.focus();
                    searchEl.select();
                }
                return;
            }
            if (isMod && key === "j") {
                e.preventDefault();
                const switcherWelcome = document.getElementById("client-switcher-welcome");
                if (switcherWelcome) switcherWelcome.textContent = "Select Workspace";
                const willOpen = clientDropdownList.classList.contains("hidden");
                clientDropdownList.classList.toggle("hidden");
                if (willOpen) {
                    renderClientSwitcher(document.getElementById("client-switcher-search")?.value || "");
                    setTimeout(() => document.getElementById("client-switcher-search")?.focus(), 40);
                }
                return;
            }
            if (e.key === "Escape" && !clientDropdownList.classList.contains("hidden")) {
                clientDropdownList.classList.add("hidden");
            }
        });
        
        // Reset logo on mouseleave from switcher container area
        const clientGridScroll = document.getElementById("client-switcher-scroll-area");
        if (clientGridScroll) {
            clientGridScroll.addEventListener("mouseleave", () => {
                const activeLogoSrc = getClientLogo(state.activeClient);
                const switcherActiveLogo = document.getElementById("switcher-active-logo");
                if (switcherActiveLogo && !switcherActiveLogo.src.endsWith(activeLogoSrc)) {
                    switcherActiveLogo.classList.add("changing");
                    setTimeout(() => {
                        switcherActiveLogo.src = activeLogoSrc;
                        switcherActiveLogo.classList.remove("changing");
                    }, 120);
                }
            });
        }
    }

    // Make native date picker trigger on click anywhere on date inputs
    document.querySelectorAll('input[type="date"]').forEach(input => {
        input.addEventListener('click', (e) => {
            try {
                if (typeof e.target.showPicker === 'function') {
                    e.target.showPicker();
                }
            } catch(err) {}
        });
    });

    // User login event listeners (Email & Password sign-in + Email Link fallback)
    const emailLoginForm = document.getElementById("email-login-form");
    if (emailLoginForm) {
        emailLoginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("login-email-input");
            const passwordInput = document.getElementById("login-password-input");
            const email = emailInput.value.trim();
            const password = passwordInput ? passwordInput.value : "";
            const errorMsgEl = document.getElementById("login-error-msg");
            const infoMsgEl = document.getElementById("login-info-msg");
            const submitBtn = document.getElementById("login-submit-btn");

            const lowerEmail = email.toLowerCase();
            const clientEmails = ["advisor.media.rail@gmail.com", "prteamrvnl@gmail.com", "prrvnl1@gmail.com", "sanjamcreatives@gmail.com"];
            const greenshineEmails = ["bkt@greenshinesolar.in", "rishabh.singh@greenshinesolar.in", "sanjamanand03@gmail.com"];
            const allowedHubEmails = ["stutio2465@gmail.com", "sajidali.rdec@gmail.com"];
            if (!lowerEmail.endsWith("@candour.co.in") && !allowedHubEmails.includes(lowerEmail) && !clientEmails.includes(lowerEmail) && !greenshineEmails.includes(lowerEmail)) {
                if (errorMsgEl) {
                    errorMsgEl.textContent = "Access Denied: This email address is not permitted.";
                    errorMsgEl.style.display = "block";
                }
                if (infoMsgEl) infoMsgEl.style.display = "none";
                return;
            }

            if (!password) {
                if (errorMsgEl) {
                    errorMsgEl.textContent = "Please enter your password to sign in. If you don't have a password yet, request a login link below.";
                    errorMsgEl.style.display = "block";
                }
                if (infoMsgEl) infoMsgEl.style.display = "none";
                return;
            }

            if (errorMsgEl) errorMsgEl.style.display = "none";
            if (infoMsgEl) {
                infoMsgEl.textContent = "Signing in...";
                infoMsgEl.style.color = "var(--accent-blue)";
                infoMsgEl.style.display = "block";
            }
            if (submitBtn) submitBtn.disabled = true;

            const rememberMeInput = document.getElementById("login-remember-me");
            const persistence = (rememberMeInput && rememberMeInput.checked) 
                ? firebase.auth.Auth.Persistence.LOCAL 
                : firebase.auth.Auth.Persistence.SESSION;

            firebase.auth().setPersistence(persistence)
                .then(() => {
                    return firebase.auth().signInWithEmailAndPassword(email, password);
                })
                .then(() => {
                    if (infoMsgEl) infoMsgEl.style.display = "none";
                    if (submitBtn) submitBtn.disabled = false;
                    if (passwordInput) passwordInput.value = "";
                })
                .catch((error) => {
                    console.error("Error signing in with password:", error);
                    if (infoMsgEl) infoMsgEl.style.display = "none";
                    if (errorMsgEl) {
                        errorMsgEl.textContent = `Failed to sign in: ${error.message}`;
                        errorMsgEl.style.display = "block";
                    }
                    if (submitBtn) submitBtn.disabled = false;
                });
        });
    }

    const sendLinkBtn = document.getElementById("login-send-link-btn");
    if (sendLinkBtn) {
        sendLinkBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("login-email-input");
            const email = emailInput.value.trim();
            const errorMsgEl = document.getElementById("login-error-msg");
            const infoMsgEl = document.getElementById("login-info-msg");

            if (!email) {
                if (errorMsgEl) {
                    errorMsgEl.textContent = "Please enter your email address first.";
                    errorMsgEl.style.display = "block";
                }
                if (infoMsgEl) infoMsgEl.style.display = "none";
                return;
            }

            const lowerEmail = email.toLowerCase();
            const clientEmails = ["advisor.media.rail@gmail.com", "prteamrvnl@gmail.com", "prrvnl1@gmail.com", "sanjamcreatives@gmail.com"];
            const greenshineEmails = ["bkt@greenshinesolar.in", "rishabh.singh@greenshinesolar.in", "sanjamanand03@gmail.com"];
            const allowedHubEmails = ["stutio2465@gmail.com", "sajidali.rdec@gmail.com"];
            if (!lowerEmail.endsWith("@candour.co.in") && !allowedHubEmails.includes(lowerEmail) && !clientEmails.includes(lowerEmail) && !greenshineEmails.includes(lowerEmail)) {
                if (errorMsgEl) {
                    errorMsgEl.textContent = "Access Denied: This email address is not permitted.";
                    errorMsgEl.style.display = "block";
                }
                if (infoMsgEl) infoMsgEl.style.display = "none";
                return;
            }

            if (errorMsgEl) errorMsgEl.style.display = "none";
            if (infoMsgEl) {
                infoMsgEl.textContent = "Sending secure login link...";
                infoMsgEl.style.color = "var(--accent-blue)";
                infoMsgEl.style.display = "block";
            }

            const actionCodeSettings = {
                url: window.location.origin + window.location.pathname,
                handleCodeInApp: true
            };

            firebase.auth().sendSignInLinkToEmail(email, actionCodeSettings)
                .then(() => {
                    window.localStorage.setItem('emailForSignIn', email);
                    if (infoMsgEl) {
                        infoMsgEl.textContent = `Success! A login link has been sent to ${email}. Please check your inbox (and spam folder) and click the link to sign in.`;
                        infoMsgEl.style.color = "var(--accent-blue)";
                    }
                })
                .catch((error) => {
                    console.error("Error sending email link:", error);
                    if (infoMsgEl) infoMsgEl.style.display = "none";
                    if (errorMsgEl) {
                        errorMsgEl.textContent = `Failed to send link: ${error.message}`;
                        errorMsgEl.style.display = "block";
                    }
                });
        });
    }

    const forgotPwBtn = document.getElementById("login-forgot-pw-btn");
    if (forgotPwBtn) {
        forgotPwBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const emailInput = document.getElementById("login-email-input");
            const email = emailInput.value.trim();
            const errorMsgEl = document.getElementById("login-error-msg");
            const infoMsgEl = document.getElementById("login-info-msg");

            if (!email) {
                if (errorMsgEl) {
                    errorMsgEl.textContent = "Please enter your email address first.";
                    errorMsgEl.style.display = "block";
                }
                if (infoMsgEl) infoMsgEl.style.display = "none";
                return;
            }

            const lowerEmail = email.toLowerCase();
            const clientEmails = ["advisor.media.rail@gmail.com", "prteamrvnl@gmail.com", "prrvnl1@gmail.com", "sanjamcreatives@gmail.com"];
            const greenshineEmails = ["bkt@greenshinesolar.in", "rishabh.singh@greenshinesolar.in", "sanjamanand03@gmail.com"];
            const allowedHubEmails = ["stutio2465@gmail.com", "sajidali.rdec@gmail.com"];
            if (!lowerEmail.endsWith("@candour.co.in") && !allowedHubEmails.includes(lowerEmail) && !clientEmails.includes(lowerEmail) && !greenshineEmails.includes(lowerEmail)) {
                if (errorMsgEl) {
                    errorMsgEl.textContent = "Access Denied: This email address is not permitted.";
                    errorMsgEl.style.display = "block";
                }
                if (infoMsgEl) infoMsgEl.style.display = "none";
                return;
            }

            if (errorMsgEl) errorMsgEl.style.display = "none";
            if (infoMsgEl) {
                infoMsgEl.textContent = "Sending password setup/reset link...";
                infoMsgEl.style.color = "var(--accent-blue)";
                infoMsgEl.style.display = "block";
            }

            firebase.auth().sendPasswordResetEmail(email)
                .then(() => {
                    if (infoMsgEl) {
                        infoMsgEl.textContent = `Success! A password reset/setup link has been sent to ${email}. Please check your inbox and follow the instructions to set up your password.`;
                        infoMsgEl.style.color = "var(--accent-blue)";
                    }
                })
                .catch((error) => {
                    console.error("Error sending password reset email:", error);
                    if (infoMsgEl) infoMsgEl.style.display = "none";
                    if (errorMsgEl) {
                        errorMsgEl.textContent = `Failed to send password link: ${error.message}`;
                        errorMsgEl.style.display = "block";
                    }
                });
        });
    }

    const userBadge = document.getElementById("user-badge");
    if (userBadge) {
        userBadge.addEventListener("click", () => {
            if (confirm(`Logged in as ${state.currentUser}. Do you want to sign out?`)) {
                firebase.auth().signOut().then(() => {
                    alert("Signed out successfully!");
                }).catch(err => {
                    console.error("Sign-out error:", err);
                });
            }
        });
    }
    
    // Access pending overlay buttons
    const pendingRefreshBtn = document.getElementById("access-pending-refresh-btn");
    if (pendingRefreshBtn) {
        pendingRefreshBtn.addEventListener("click", () => {
            window.location.reload();
        });
    }
    
    const pendingLogoutBtn = document.getElementById("access-pending-logout-btn");
    if (pendingLogoutBtn) {
        pendingLogoutBtn.addEventListener("click", () => {
            firebase.auth().signOut().then(() => {
                window.location.reload();
            }).catch(err => {
                console.error("Sign-out error:", err);
            });
        });
    }

    // Initialize API Key Status display
    updateApiKeyStatus();
}

// Adjust UI dropdown options dynamically based on client capabilities
function adjustClientSpecificOptions(client) {
    // 1. Task Type Filter Dropdown
    const filterType = document.getElementById("filter-type");
    if (filterType) {
        if (isPROnlyClient(client)) {
            filterType.innerHTML = `
                <option value="all">All Types</option>
                <option value="PR Update">PR Update</option>
                <option value="Digital Campaigns">Digital Campaigns</option>
            `;
        } else if (client === "iCode") {
            filterType.innerHTML = `
                <option value="all">All Campaigns</option>
                <option value="Organic">Organic Campaign</option>
                <option value="Paid">Paid Campaign</option>
            `;
        } else if (client === "Legrand" || client === "Kompact AI") {
            filterType.innerHTML = `
                <option value="all">All Types</option>
                <option value="Social Media">Social Media Post</option>
                <option value="PR Update">PR Update</option>
                <option value="Digital Campaigns">Digital Campaigns</option>
            `;
        } else if (client === "BT Group") {
            filterType.innerHTML = `
                <option value="all">All Types</option>
                <option value="Social Media">Social Media Post</option>
                <option value="Creative / Collateral">Creative / Collateral</option>
                <option value="Digital Campaigns">Digital Campaigns</option>
            `;
        } else {
            filterType.innerHTML = `
                <option value="all">All Types</option>
                <option value="Social Media">Social Media Post</option>
                <option value="PR Update">PR Update</option>
                <option value="Creative / Collateral">Creative / Collateral</option>
                <option value="Digital Campaigns">Digital Campaigns</option>
            `;
        }
    }

    // 2. Task Drawer Type Dropdown
    const taskTypeSelect = document.getElementById("task-type");
    const taskTypeGroup = document.getElementById("task-type-group");
    const icodeCampaignGroup = document.getElementById("icode-campaign-group");
    const greenshineCampaignGroup = document.getElementById("greenshine-campaign-group");
    if (taskTypeSelect) {
        if (isPROnlyClient(client)) {
            if (taskTypeGroup) taskTypeGroup.classList.remove("hidden");
            taskTypeSelect.setAttribute("required", "required");
            if (icodeCampaignGroup) icodeCampaignGroup.classList.add("hidden");
            if (greenshineCampaignGroup) greenshineCampaignGroup.classList.add("hidden");

            taskTypeSelect.innerHTML = `
                <option value="PR Update">PR Update (Press Release / Media)</option>
                <option value="Digital Campaigns">Digital Campaigns</option>
            `;
        } else if (client === "iCode") {
            if (taskTypeGroup) taskTypeGroup.classList.add("hidden");
            taskTypeSelect.removeAttribute("required");
            if (icodeCampaignGroup) icodeCampaignGroup.classList.remove("hidden");
            if (greenshineCampaignGroup) greenshineCampaignGroup.classList.add("hidden");
        } else {
            if (taskTypeGroup) taskTypeGroup.classList.remove("hidden");
            taskTypeSelect.setAttribute("required", "required");
            if (icodeCampaignGroup) icodeCampaignGroup.classList.add("hidden");
            if (greenshineCampaignGroup) greenshineCampaignGroup.classList.add("hidden");

            taskTypeSelect.innerHTML = `
                <option value="Social Media">Social Media Post</option>
                <option value="PR Update">PR Update (Press Release / Media)</option>
                <option value="Creative / Collateral">Creative / Collateral (Print Ads, Newsletters, Collaterals)</option>
                <option value="Digital Campaigns">Digital Campaigns</option>
            `;
            if (client === "Legrand" || client === "Kompact AI") {
                const creativeDrawerOpt = taskTypeSelect.querySelector('option[value="Creative / Collateral"]');
                if (creativeDrawerOpt) creativeDrawerOpt.remove();
            }
            if (client === "BT Group") {
                const prDrawerOpt = taskTypeSelect.querySelector('option[value="PR Update"]');
                if (prDrawerOpt) prDrawerOpt.remove();
            }
        }
    }

    // 3. iCode Centers Field Group Visibility
    const icodeCentersGroup = document.getElementById("icode-centers-group");
    if (icodeCentersGroup) {
        if (client === "iCode") {
            icodeCentersGroup.classList.remove("hidden");
        } else {
            icodeCentersGroup.classList.add("hidden");
        }
    }

    // 4. Toggle month dropdown vs checkboxes in Report Builder
    const monthSelectContainer = document.getElementById("report-month-select-container");
    const monthCheckboxesContainer = document.getElementById("report-month-checkboxes-container");
    const reportPeriodType = document.getElementById("report-period-type");

    if (monthSelectContainer && monthCheckboxesContainer) {
        const periodType = reportPeriodType ? reportPeriodType.value : "monthly";
        if ((client === "Legrand" || client === "LDCS") && periodType === "monthly") {
            monthSelectContainer.style.display = "none";
            monthCheckboxesContainer.style.display = "";
        } else {
            monthSelectContainer.style.display = "";
            monthCheckboxesContainer.style.display = "none";
        }
    }
    checkReadOnlyPermissions();
}

const ADMIN_EMAILS = ["sanjam@candour.co.in", "stutio2465@gmail.com", "lovina@candour.co.in"];

function isUserRevoked(email) {
    if (!email) return false;
    const lowerEmail = String(email).trim().toLowerCase();
    if (ADMIN_EMAILS.includes(lowerEmail)) return false;
    return Array.isArray(state.revokedUsers) && state.revokedUsers.includes(lowerEmail);
}

function enforceRevokedLockout(email) {
    const overlay = document.getElementById("login-modal-overlay");
    const errorMsgEl = document.getElementById("login-error-msg");
    const accessPendingOverlay = document.getElementById("access-pending-overlay");
    const displayNameEl = document.getElementById("user-display-name");

    if (accessPendingOverlay) accessPendingOverlay.style.display = "none";
    firebase.auth().signOut().finally(() => {
        state.currentUser = "";
        state.currentUserEmail = "";
        state.tasks = [];
        if (displayNameEl) displayNameEl.textContent = "...";
        if (overlay) overlay.style.display = "flex";
        if (errorMsgEl) {
            errorMsgEl.textContent = `Access Revoked: ${email || "This account"} no longer has permission to access Candour Hub.`;
            errorMsgEl.style.display = "block";
        }
        hidePreloader();
    });
}

function getUserClientPermission(email, client) {
    if (!email) return "None";
    const lowerEmail = email.toLowerCase();
    
    // Super admins always have Full access to all clients
    if (ADMIN_EMAILS.includes(lowerEmail)) {
        if (state.userPermissions) {
            const adminPerms = state.userPermissions[lowerEmail] || 
                               state.userPermissions[email] ||
                               Object.entries(state.userPermissions).find(([k]) => k.toLowerCase() === lowerEmail)?.[1];
            if (adminPerms) {
                if (adminPerms[client]) return adminPerms[client];
                if (client === "Greenshine Solar" && adminPerms["Green Shine Solar"]) return adminPerms["Green Shine Solar"];
                if (client === "Green Shine Solar" && adminPerms["Greenshine Solar"]) return adminPerms["Greenshine Solar"];
            }
        }
        return "Full";
    }

    // Revoked / offboarded accounts have zero access everywhere
    if (isUserRevoked(lowerEmail)) {
        return "None";
    }

    // 1. Check if there is an explicit permission entry for this user first
    if (state.userPermissions) {
        const userPerms = state.userPermissions[lowerEmail] || 
                          state.userPermissions[email] ||
                          Object.entries(state.userPermissions).find(([k]) => k.toLowerCase() === lowerEmail)?.[1];
        
        if (userPerms) {
            // Check direct client key first (e.g. "Greenshine Solar")
            if (userPerms[client] !== undefined && userPerms[client] !== "None") {
                return userPerms[client];
            }
            // Check aliases for Greenshine Solar / Green Shine Solar
            if (client === "Greenshine Solar" && userPerms["Green Shine Solar"] !== undefined && userPerms["Green Shine Solar"] !== "None") {
                return userPerms["Green Shine Solar"];
            }
            if (client === "Green Shine Solar" && userPerms["Greenshine Solar"] !== undefined && userPerms["Greenshine Solar"] !== "None") {
                return userPerms["Greenshine Solar"];
            }
            
            // Explicit "None" checks
            if (userPerms[client] !== undefined) {
                return userPerms[client];
            }
            if (client === "Greenshine Solar" && userPerms["Green Shine Solar"] !== undefined) {
                return userPerms["Green Shine Solar"];
            }
            if (client === "Green Shine Solar" && userPerms["Greenshine Solar"] !== undefined) {
                return userPerms["Greenshine Solar"];
            }

            if (userPerms.isAdmin) {
                return "Full";
            }
            return "None";
        }
    }
    
    // 3. Fallback: If not explicitly configured, but ends with @candour.co.in, default to None (Access Pending)
    if (lowerEmail.endsWith("@candour.co.in")) {
        return "None";
    }
    
    // View-only platform guest access
    if (lowerEmail === "sajidali.rdec@gmail.com") {
        return "ReadOnly";
    }
    
    // 4. Default for anyone else
    return "None";
}

function getClientList() {
    return ALL_CLIENTS;
}

// Render Client Switcher dynamically with grouping and search filter
function renderClientSwitcher(searchQuery = "") {
    const scrollArea = document.getElementById("client-switcher-scroll-area");
    if (!scrollArea) return;

    const modalContent = document.getElementById("client-switcher-modal-content");
    const lowerQuery = searchQuery.trim().toLowerCase();
    
    // 1. Determine which clients the user has access to
    const allowedClients = getClientList().filter(c => getUserClientPermission(state.currentUserEmail, c) !== "None");

    // 2. Count PR and Social clients they have access to
    const hasPRAccess = allowedClients.some(c => PR_ONLY_CLIENTS.includes(c));
    const hasSocialAccess = allowedClients.some(c => SOCIAL_CREATIVE_CLIENTS.includes(c));
    const showLargeLayout = hasPRAccess && hasSocialAccess;

    // Toggle wide layout class on modal content box based on layout configuration
    if (modalContent) {
        if (showLargeLayout) {
            modalContent.classList.add("large-modal");
        } else {
            modalContent.classList.remove("large-modal");
        }
    }

    // Filter clients based on search query and permissions
    const filteredPR = PR_ONLY_CLIENTS.filter(c => c.toLowerCase().includes(lowerQuery) && allowedClients.includes(c));
    const filteredSocial = SOCIAL_CREATIVE_CLIENTS.filter(c => c.toLowerCase().includes(lowerQuery) && allowedClients.includes(c));

    let html = "";

    if (showLargeLayout) {
        // LARGE LAYOUT: Divided into 2 sections with group headings
        // Render PR Accounts
        if (filteredPR.length > 0) {
            html += `
                <div class="client-switcher-group" style="margin-bottom: 24px; padding: 0 10px;">
                    <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 1px; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;">PR Accounts</h4>
                    <div class="client-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 14px;">
            `;
            filteredPR.forEach(client => {
                const isActive = state.activeClient === client;
                const logo = getClientLogo(client);
                html += `
                    <div class="client-option ${isActive ? 'active' : ''}" data-client="${client}" style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--bg-primary); border: 1px solid ${isActive ? 'var(--accent-blue)' : 'var(--border-color)'}; padding: 14px; border-radius: 12px; cursor: pointer; transition: all var(--transition-fast); text-align: center; gap: 8px; box-shadow: ${isActive ? '0 0 12px rgba(59, 130, 246, 0.15)' : 'none'};">
                        <img src="${logo}" alt="${client} Logo" style="width: 100px; height: 45px; object-fit: contain; border-radius: 4px;">
                        <span style="font-size: 13px; font-weight: 600; color: var(--text-primary);">${client}</span>
                    </div>
                `;
            });
            html += `
                    </div>
                </div>
            `;
        }

        // Render Social & Creative Accounts
        if (filteredSocial.length > 0) {
            html += `
                <div class="client-switcher-group" style="margin-bottom: 24px; padding: 0 10px;">
                    <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 1px; margin-bottom: 12px; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;">Social & Creative Accounts</h4>
                    <div class="client-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 14px;">
            `;
            filteredSocial.forEach(client => {
                const isActive = state.activeClient === client;
                const logo = getClientLogo(client);
                html += `
                    <div class="client-option ${isActive ? 'active' : ''}" data-client="${client}" style="display: flex; flex-direction: column; align-items: center; justify-content: center; background: var(--bg-primary); border: 1px solid ${isActive ? 'var(--accent-blue)' : 'var(--border-color)'}; padding: 14px; border-radius: 12px; cursor: pointer; transition: all var(--transition-fast); text-align: center; gap: 8px; box-shadow: ${isActive ? '0 0 12px rgba(59, 130, 246, 0.15)' : 'none'};">
                        <img src="${logo}" alt="${client} Logo" style="width: 100px; height: 45px; object-fit: contain; border-radius: 4px;">
                        <span style="font-size: 13px; font-weight: 600; color: var(--text-primary);">${client}</span>
                    </div>
                `;
            });
            html += `
                    </div>
                </div>
            `;
        }
    } else {
        // NARROW LAYOUT: Flat grid, no sections, matching original styling exactly
        const allFiltered = [...filteredPR, ...filteredSocial];
        if (allFiltered.length > 0) {
            html += `<div class="client-grid">`;
            allFiltered.forEach(client => {
                const isActive = state.activeClient === client;
                const logo = getClientLogo(client);
                html += `
                    <div class="client-option ${isActive ? 'active' : ''}" data-client="${client}">
                        <img src="${logo}" alt="${client} Logo" style="width: 110px; height: 50px; object-fit: contain;">
                        <span>${client}</span>
                    </div>
                `;
            });
            html += `</div>`;
        }
    }

    if (filteredPR.length === 0 && filteredSocial.length === 0) {
        html = `
            <div style="text-align: center; padding: 40px; color: var(--text-muted); font-size: 14px;">
                <i class="fa-solid fa-folder-open" style="font-size: 32px; margin-bottom: 12px; display: block; color: var(--border-color);"></i>
                No matching workspace found.
            </div>
        `;
    }

    scrollArea.innerHTML = html;

    // Attach click and hover listeners dynamically to client options
    scrollArea.querySelectorAll(".client-option").forEach(opt => {
        opt.addEventListener("click", (e) => {
            e.stopPropagation();
            const selectedClient = opt.getAttribute("data-client");
            
            try {
                switchClient(selectedClient);
            } catch (err) {
                console.error("Error switching client workspace:", err);
            }
            
            const clientDropdownList = document.getElementById("client-dropdown-list");
            const contentBox = document.getElementById("client-switcher-modal-content");
            if (contentBox && clientDropdownList) {
                contentBox.classList.add("minimizing");
                clientDropdownList.classList.add("minimizing");
                
                setTimeout(() => {
                    clientDropdownList.classList.add("hidden");
                    contentBox.classList.remove("minimizing");
                    clientDropdownList.classList.remove("minimizing");
                }, 500);
            } else if (clientDropdownList) {
                clientDropdownList.classList.add("hidden");
            }
        });

        opt.addEventListener("mouseenter", () => {
            const hoveredClient = opt.getAttribute("data-client");
            const hoveredLogoSrc = getClientLogo(hoveredClient);
            const switcherActiveLogo = document.getElementById("switcher-active-logo");
            if (switcherActiveLogo && !switcherActiveLogo.src.endsWith(hoveredLogoSrc)) {
                switcherActiveLogo.classList.add("changing");
                setTimeout(() => {
                    switcherActiveLogo.src = hoveredLogoSrc;
                    switcherActiveLogo.classList.remove("changing");
                }, 120);
            }
        });
    });
}

function checkUserIsAdmin(email) {
    if (!email) return false;
    const lowerEmail = email.toLowerCase();
    
    // 1. Hardcoded super-admins (never locked out)
    if (ADMIN_EMAILS.includes(lowerEmail)) {
        return true;
    }

    // Revoked accounts are never admins
    if (isUserRevoked(lowerEmail)) {
        return false;
    }
    
    // 2. Read from database permissions (case-insensitive)
    if (state.userPermissions) {
        const userPerms = state.userPermissions[lowerEmail] || 
                          Object.entries(state.userPermissions).find(([k]) => k.toLowerCase() === lowerEmail)?.[1];
        if (userPerms) {
            return userPerms.isAdmin === true;
        }
    }
    
    return false;
}

function checkReadOnlyPermissions() {
    const isReadOnly = getUserClientPermission(state.currentUserEmail, state.activeClient) === "ReadOnly";
    const quickAddBtn = document.getElementById("quick-add-btn");
    if (quickAddBtn) {
        quickAddBtn.style.display = isReadOnly ? "none" : "";
    }
    
    // Hide administrative controls if the user is not an Admin
    const isAdmin = checkUserIsAdmin(state.currentUserEmail);
    const resetBtn = document.getElementById("reset-db-btn");
    if (resetBtn) resetBtn.style.display = isAdmin ? "" : "none";
    
    const importCard = document.querySelector('.settings-card .import-actions')?.closest('.settings-card');
    if (importCard) importCard.style.display = isAdmin ? "" : "none";
    
    const googleSheetSyncCard = document.querySelector('.settings-card .sync-url-input-group')?.closest('.settings-card');
    if (googleSheetSyncCard) googleSheetSyncCard.style.display = isAdmin ? "" : "none";
    
    // Hide password control card if not admin
    const passwordControlCard = document.getElementById("change-password-input")?.closest('.settings-card');
    if (passwordControlCard) passwordControlCard.style.display = isAdmin ? "" : "none";
    
    // Hide team permissions matrix card if not admin
    const teamPermissionsCard = document.getElementById("new-user-email")?.closest('.settings-card');
    if (teamPermissionsCard) teamPermissionsCard.style.display = isAdmin ? "" : "none";

    // Hide/show the Admin Panel tab in the sidebar
    const settingsTabBtn = document.querySelector('.nav-btn[data-tab="settings"]');
    if (settingsTabBtn) {
        settingsTabBtn.style.display = isAdmin ? "" : "none";
    }
    
    // If not admin and on settings tab, redirect to dashboard
    if (!isAdmin && state.activeTab === "settings") {
        switchTab("dashboard");
    }
}

// Render the user permissions matrix inside the Settings tab
function renderPermissionsMatrix() {
    const header = document.getElementById("permissions-matrix-header");
    const body = document.getElementById("permissions-matrix-body");
    if (!header || !body) return;
    
    // 1. Build Header Row (Simplified 4 columns)
    let headerHtml = `<th style="padding: 12px 16px; font-weight: 600; font-size: 13px;">Team Member Email</th>`;
    headerHtml += `<th style="padding: 12px 16px; font-weight: 600; font-size: 13px; text-align: center;">Is Admin?</th>`;
    headerHtml += `<th style="padding: 12px 16px; font-weight: 600; font-size: 13px;">Client Access Summary</th>`;
    headerHtml += `<th style="padding: 12px 16px; font-weight: 600; font-size: 13px; text-align: center;">Actions</th>`;
    header.innerHTML = headerHtml;
    
    // 2. Build Body Rows
    body.innerHTML = "";
    let users = Object.keys(state.userPermissions || {})
        .filter(u => !isUserRevoked(u))
        .sort();
    
    const searchInput = document.getElementById("permissions-search");
    const searchQuery = searchInput ? searchInput.value.trim().toLowerCase() : "";
    if (searchQuery) {
        users = users.filter(u => u.toLowerCase().includes(searchQuery));
    }
    
    if (users.length === 0) {
        body.innerHTML = `
            <tr>
                <td colspan="4" style="text-align: center; padding: 20px; color: var(--text-muted);">
                    No team member permission mappings found.
                </td>
            </tr>
        `;
        renderRevokedUsersList();
        return;
    }
    
    users.forEach(userEmail => {
        const tr = document.createElement("tr");
        tr.style.borderBottom = "1px solid var(--border-color)";
        
        const userIsAdmin = checkUserIsAdmin(userEmail);
        const isSuperAdmin = ADMIN_EMAILS.includes(userEmail.toLowerCase());
        const isSelf = state.currentUserEmail && userEmail.toLowerCase() === state.currentUserEmail.toLowerCase();
        const lockRemove = isSuperAdmin || isSelf;
        
        // Count active client assignments (ReadOnly or Full), ignoring internal aliases
        const userPerms = state.userPermissions[userEmail] || {};
        const activeCount = Object.keys(userPerms).filter(k => k !== "isAdmin" && k !== "Green Shine Solar" && (userPerms[k] === "Full" || userPerms[k] === "ReadOnly")).length;
        const summaryText = `Access to ${activeCount} Client${activeCount === 1 ? '' : 's'}`;

        let rowHtml = `<td style="padding: 12px 16px; font-weight: 500;">${userEmail}</td>`;
        
        // Admin column checkbox
        rowHtml += `
            <td style="padding: 12px 16px; text-align: center;">
                <input type="checkbox" class="permissions-matrix-admin-checkbox" data-user="${userEmail}" 
                    ${userIsAdmin ? "checked" : ""} 
                    ${isSuperAdmin ? "disabled" : ""} 
                    style="width: 15px; height: 15px; cursor: ${isSuperAdmin ? 'not-allowed' : 'pointer'};">
            </td>
        `;
        
        // Client Summary
        rowHtml += `<td style="padding: 12px 16px; font-size: 13px; color: var(--text-secondary);">${summaryText}</td>`;
        
        // Actions
        rowHtml += `
            <td style="padding: 12px 16px; text-align: center; display: flex; align-items: center; justify-content: center; gap: 10px;">
                <button type="button" class="btn btn-secondary-sm edit-permissions-btn" data-user="${userEmail}" style="padding: 6px 12px; font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px;">
                    <i class="fa-solid fa-user-gear"></i> Edit Permissions
                </button>
                <button type="button" class="btn btn-danger-sm remove-user-perm-btn" data-user="${userEmail}" 
                    ${lockRemove ? `disabled title="${isSuperAdmin ? 'Super Admin cannot be removed' : 'You cannot remove your own account'}"` : ""}
                    style="padding: 6px 12px; font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; ${lockRemove ? 'opacity: 0.4; cursor: not-allowed;' : ''}">
                    <i class="fa-solid fa-user-minus"></i> Remove
                </button>
            </td>
        `;
        
        tr.innerHTML = rowHtml;
        body.appendChild(tr);
    });
    
    // Wire up change listeners on admin checkboxes
    body.querySelectorAll(".permissions-matrix-admin-checkbox").forEach(checkbox => {
        checkbox.addEventListener("change", async (e) => {
            const user = e.target.getAttribute("data-user");
            const val = e.target.checked;
            
            if (!state.userPermissions[user]) state.userPermissions[user] = {};
            state.userPermissions[user].isAdmin = val;
            
            // Auto-save changes on Admin checkbox toggle
            await handleSavePermissions();
        });
    });
    
    // Wire up remove button click listeners
    body.querySelectorAll(".remove-user-perm-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
            const user = btn.getAttribute("data-user");
            const lowerUser = user ? user.toLowerCase() : "";
            if (!lowerUser || ADMIN_EMAILS.includes(lowerUser) || (state.currentUserEmail && lowerUser === state.currentUserEmail.toLowerCase())) {
                return;
            }
            if (confirm(`Remove ${user} from Candour Hub?\n\nThey will be signed out immediately and permanently blocked from accessing the platform. All tasks they previously created will remain safely intact.`)) {
                // Delete all case-matching keys cleanly
                Object.keys(state.userPermissions || {}).forEach(k => {
                    if (k.toLowerCase() === lowerUser) {
                        delete state.userPermissions[k];
                    }
                });
                if (!Array.isArray(state.revokedUsers)) state.revokedUsers = [];
                if (!state.revokedUsers.includes(lowerUser)) {
                    state.revokedUsers.push(lowerUser);
                }
                await handleSavePermissions(`Removed ${user} and revoked platform access.`);
            }
        });
    });

    renderRevokedUsersList();
}

function renderRevokedUsersList() {
    const section = document.getElementById("revoked-users-section");
    const listEl = document.getElementById("revoked-users-list");
    const countEl = document.getElementById("revoked-users-count");
    if (!section || !listEl) return;

    const revoked = (state.revokedUsers || []).filter(e => e && !ADMIN_EMAILS.includes(e.toLowerCase())).sort();
    if (countEl) countEl.textContent = String(revoked.length);

    if (revoked.length === 0) {
        section.style.display = "none";
        listEl.innerHTML = "";
        return;
    }

    section.style.display = "block";
    listEl.innerHTML = revoked.map(email => `
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 14px; border: 1px solid var(--border-color); border-radius: 6px; background: var(--bg-primary);">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 13px; font-weight: 500; color: var(--text-secondary);">${email}</span>
                <span style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 2px 7px; border-radius: 4px; background: rgba(239, 68, 68, 0.14); color: var(--accent-red);">Revoked</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm restore-revoked-user-btn" data-user="${email}" style="padding: 5px 12px; font-size: 11px;">
                <i class="fa-solid fa-rotate-left"></i> Restore Access
            </button>
        </div>
    `).join("");

    listEl.querySelectorAll(".restore-revoked-user-btn").forEach(btn => {
        btn.addEventListener("click", async () => {
            const email = btn.getAttribute("data-user");
            const lowerEmail = email ? email.toLowerCase() : "";
            if (!lowerEmail) return;
            if (!confirm(`Restore ${email} back to the active permissions matrix? They will start with No Access until you assign clients.`)) return;

            state.revokedUsers = (state.revokedUsers || []).filter(e => e.toLowerCase() !== lowerEmail);
            state.userPermissions[lowerEmail] = { isAdmin: false };
            getClientList().forEach(client => {
                state.userPermissions[lowerEmail][client] = "None";
            });
            state.userPermissions[lowerEmail]["Green Shine Solar"] = "None";

            await handleSavePermissions(`Restored ${email}. Click Edit Permissions to assign their clients.`);
        });
    });
}

// Open User Permissions Edit Drawer
function openPermissionsDrawer(userEmail) {
    state.editingPermissionUser = userEmail;
    
    // Copy existing user permissions to a temp state or initialize defaults
    const lowerEmail = userEmail.toLowerCase();
    const existingPerms = state.userPermissions[userEmail] || 
                          state.userPermissions[lowerEmail] || 
                          Object.entries(state.userPermissions || {}).find(([k]) => k.toLowerCase() === lowerEmail)?.[1] || {};
    state.editingPermissionsTemp = { isAdmin: existingPerms.isAdmin || false };
    
    getClientList().forEach(client => {
        let perm = existingPerms[client];
        if ((!perm || perm === "None") && client === "Greenshine Solar" && existingPerms["Green Shine Solar"]) {
            perm = existingPerms["Green Shine Solar"];
        }
        state.editingPermissionsTemp[client] = perm || "None";
    });
    
    const emailEl = document.getElementById("permissions-drawer-user-email");
    if (emailEl) emailEl.textContent = userEmail;
    
    const searchInput = document.getElementById("permissions-drawer-search");
    if (searchInput) searchInput.value = "";
    
    renderPermissionsDrawerGrid();
    
    const overlay = document.getElementById("permissions-drawer-overlay");
    if (overlay) overlay.classList.add("active");
}

// Close User Permissions Edit Drawer
function closePermissionsDrawer() {
    state.editingPermissionUser = null;
    state.editingPermissionsTemp = null;
    
    const overlay = document.getElementById("permissions-drawer-overlay");
    if (overlay) overlay.classList.remove("active");
}

// Render dynamic Client Access list inside the permissions drawer
function renderPermissionsDrawerGrid(searchQuery = "") {
    const container = document.getElementById("permissions-drawer-client-grid-container");
    if (!container) return;
    
    const lowerQuery = searchQuery.trim().toLowerCase();
    
    // Filter client options based on search query
    const filteredPR = PR_ONLY_CLIENTS.filter(c => c.toLowerCase().includes(lowerQuery));
    const filteredSocial = SOCIAL_CREATIVE_CLIENTS.filter(c => c.toLowerCase().includes(lowerQuery));
    
    let html = "";
    
    const makeSelectHtml = (client) => {
        const currentVal = state.editingPermissionsTemp[client] || "None";
        return `
            <select class="permissions-drawer-select" data-client="${client}" style="padding: 6px 10px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); font-size: 13px; font-weight: 600; outline: none; cursor: pointer;">
                <option value="None" ${currentVal === "None" ? "selected" : ""}>No Access</option>
                <option value="ReadOnly" ${currentVal === "ReadOnly" ? "selected" : ""}>Read-Only</option>
                <option value="Full" ${currentVal === "Full" ? "selected" : ""}>Full Access</option>
            </select>
        `;
    };
    
    // 1. PR Accounts Group
    if (filteredPR.length > 0) {
        html += `
            <div class="permissions-group-section" style="display: flex; flex-direction: column; gap: 8px;">
                <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.5px; border-bottom: 1px solid var(--border-color); padding-bottom: 4px; margin: 0;">PR Accounts</h4>
                <div style="display: flex; flex-direction: column; gap: 8px;">
        `;
        filteredPR.forEach(client => {
            const logo = getClientLogo(client);
            html += `
                <div class="permissions-drawer-row" style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-primary); border: 1px solid var(--border-color); padding: 8px 12px; border-radius: 8px; gap: 12px;">
                    <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
                        <img src="${logo}" alt="${client} Logo" style="width: 24px; height: 24px; object-fit: contain;">
                        <span style="font-size: 13px; font-weight: 600; color: var(--text-primary); text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${client}</span>
                    </div>
                    ${makeSelectHtml(client)}
                </div>
            `;
        });
        html += `
                </div>
            </div>
        `;
    }
    
    // 2. Social Accounts Group
    if (filteredSocial.length > 0) {
        html += `
            <div class="permissions-group-section" style="display: flex; flex-direction: column; gap: 8px; margin-top: 10px;">
                <h4 style="font-size: 11px; text-transform: uppercase; color: var(--text-muted); font-weight: 700; letter-spacing: 0.5px; border-bottom: 1px solid var(--border-color); padding-bottom: 4px; margin: 0;">Social & Creative Accounts</h4>
                <div style="display: flex; flex-direction: column; gap: 8px;">
        `;
        filteredSocial.forEach(client => {
            const logo = getClientLogo(client);
            html += `
                <div class="permissions-drawer-row" style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-primary); border: 1px solid var(--border-color); padding: 8px 12px; border-radius: 8px; gap: 12px;">
                    <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
                        <img src="${logo}" alt="${client} Logo" style="width: 24px; height: 24px; object-fit: contain;">
                        <span style="font-size: 13px; font-weight: 600; color: var(--text-primary); text-overflow: ellipsis; overflow: hidden; white-space: nowrap;">${client}</span>
                    </div>
                    ${makeSelectHtml(client)}
                </div>
            `;
        });
        html += `
                </div>
            </div>
        `;
    }
    
    if (filteredPR.length === 0 && filteredSocial.length === 0) {
        html = `
            <div style="text-align: center; padding: 20px; color: var(--text-muted); font-size: 13px;">
                No workspaces match filter.
            </div>
        `;
    }
    
    container.innerHTML = html;
    
    // Bind change listener on selects
    container.querySelectorAll(".permissions-drawer-select").forEach(select => {
        select.addEventListener("change", (e) => {
            const client = e.target.getAttribute("data-client");
            const val = e.target.value;
            state.editingPermissionsTemp[client] = val;
        });
    });
}

async function handleAddUserPermission() {
    const emailInput = document.getElementById("new-user-email");
    if (!emailInput) return;
    
    const email = emailInput.value.trim().toLowerCase();
    if (!email) {
        alert("Please enter a valid email address.");
        return;
    }

    const wasRevoked = isUserRevoked(email);
    if (wasRevoked) {
        if (!confirm(`${email} is currently in the Revoked / Offboarded list. Restore them to active permissions with No Access until you assign clients?`)) {
            return;
        }
        state.revokedUsers = (state.revokedUsers || []).filter(e => e.toLowerCase() !== email);
    }
    
    const exists = Object.keys(state.userPermissions || {}).some(k => k.toLowerCase() === email);
    if (exists) {
        alert("This user already exists in the permissions matrix.");
        return;
    }
    
    // Initialize default permissions (No Access and not admin by default)
    state.userPermissions[email] = {
        isAdmin: false
    };
    getClientList().forEach(client => {
        state.userPermissions[email][client] = "None";
    });
    state.userPermissions[email]["Green Shine Solar"] = "None";
    
    emailInput.value = "";
    renderPermissionsMatrix();
    if (wasRevoked) {
        await handleSavePermissions(`Restored ${email}. Click Edit Permissions to assign their clients.`);
    }
}

async function handleSavePermissions(msgOrEvent) {
    const successMessage = (typeof msgOrEvent === "string" && msgOrEvent.trim())
        ? msgOrEvent
        : "User permissions saved successfully!";
    setSyncStatus('saving');
    const configRef = db.collection('rvnl_tracker').doc('settings_config');
    const payload = {
        userPermissions: state.userPermissions || {},
        revokedUsers: state.revokedUsers || [],
        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    };
    try {
        try {
            // Use .update() so deleted user keys are actually removed from the Firestore map instead of merged back
            await configRef.update(payload);
        } catch (updateErr) {
            if (updateErr && updateErr.code === 'not-found') {
                await configRef.set(payload, { merge: true });
            } else {
                throw updateErr;
            }
        }
        
        localStorage.setItem("rvnl_user_permissions", JSON.stringify(state.userPermissions));
        setSyncStatus('synced');
        renderPermissionsMatrix();
        if (typeof showToast === "function") {
            showToast("Permissions Updated", successMessage);
        } else {
            alert(successMessage);
        }
        
        // Re-evaluate current user permissions and apply limits immediately
        checkReadOnlyPermissions();
        switchClient(state.activeClient);
    } catch (err) {
        console.error("Error saving permissions:", err);
        alert("Failed to save permissions to Firestore database: " + err.message);
        setSyncStatus('offline');
    }
}
    // Helper to recursively list all files in Firebase Storage
async function listAllFilesRecursively(ref) {
    const listResult = await ref.listAll();
    let files = [...listResult.items];
    const subDirPromises = listResult.prefixes.map(async (prefixRef) => {
        const subFiles = await listAllFilesRecursively(prefixRef);
        files = files.concat(subFiles);
    });
    await Promise.all(subDirPromises);
    return files;
}

// Calculate and update the storage limit capacity progress indicator
async function updateStorageIndicator() {
    const fillEl = document.getElementById("storage-bar-fill");
    const usageEl = document.getElementById("storage-usage-text");
    const statusEl = document.getElementById("storage-status-text");
    
    if (fillEl && usageEl && statusEl) {
        try {
            // Stringify tasks state to approximate Firestore UTF-8 bytes payload size
            const payload = JSON.stringify({ tasks: state.tasks });
            const totalSizeBytes = new Blob([payload]).size;
            const sizeKB = (totalSizeBytes / 1024).toFixed(2);
            const limitKB = 1024; // 1 MB limit in Firestore for single document payload
            const percentage = Math.min((totalSizeBytes / (limitKB * 1024)) * 100, 100).toFixed(2);

            fillEl.style.width = `${percentage}%`;
            usageEl.textContent = `${sizeKB} KB of 1024 KB used (${percentage}%)`;

            if (percentage < 60) {
                fillEl.style.backgroundColor = "var(--accent-green)";
                statusEl.textContent = "Safe";
                statusEl.style.color = "var(--accent-green)";
            } else if (percentage < 85) {
                fillEl.style.backgroundColor = "var(--accent-amber)";
                statusEl.textContent = "Warning: Approaching Limit";
                statusEl.style.color = "var(--accent-amber)";
            } else {
                fillEl.style.backgroundColor = "var(--accent-red)";
                statusEl.textContent = "Critical: Backup & Reset recommended";
                statusEl.style.color = "var(--accent-red)";
            }
        } catch (err) {
            console.error("Error updating database storage indicator:", err);
        }
    }

    // Now calculate Firebase Storage usage
    const fFillEl = document.getElementById("firebase-storage-bar-fill");
    const fUsageEl = document.getElementById("firebase-storage-usage-text");
    const fStatusEl = document.getElementById("firebase-storage-status-text");

    if (fFillEl && fUsageEl && fStatusEl) {
        try {
            // Fetch list of files from Storage task_images folder recursively
            const storageRef = firebase.storage().ref().child('task_images');
            const allFiles = await listAllFilesRecursively(storageRef);
            
            let totalSizeBytes = 0;
            const metadataPromises = allFiles.map(async (itemRef) => {
                const metadata = await itemRef.getMetadata();
                totalSizeBytes += metadata.size;
            });
            
            await Promise.all(metadataPromises);
            
            const sizeMB = (totalSizeBytes / (1024 * 1024)).toFixed(2);
            const limitMB = 5120; // 5 GB limit in MB
            const percentage = Math.min((totalSizeBytes / (limitMB * 1024 * 1024)) * 100, 100).toFixed(2);

            fFillEl.style.width = `${percentage}%`;
            fUsageEl.textContent = `${sizeMB} MB of 5120 MB used (${percentage}%)`;

            if (percentage < 60) {
                fFillEl.style.backgroundColor = "var(--accent-green)";
                fStatusEl.textContent = "Safe";
                fStatusEl.style.color = "var(--accent-green)";
            } else if (percentage < 85) {
                fFillEl.style.backgroundColor = "var(--accent-amber)";
                fStatusEl.textContent = "Warning: Approaching Limit";
                fStatusEl.style.color = "var(--accent-amber)";
            } else {
                fFillEl.style.backgroundColor = "var(--accent-red)";
                fStatusEl.textContent = "Critical";
                fStatusEl.style.color = "var(--accent-red)";
            }
        } catch (err) {
            console.error("Error updating Firebase Storage indicator:", err);
            fUsageEl.textContent = "Error calculating storage";
            fStatusEl.textContent = "Unavailable";
            fStatusEl.style.color = "var(--accent-red)";
        }
    }
}

// Clean up orphaned images in Firebase Storage that are not referenced in the tasks database
async function cleanupOrphanedImages() {
    const btn = document.getElementById("cleanup-storage-btn");
    if (!btn) return;
    
    if (!confirm("Are you sure you want to clean up orphaned images? This will delete all files in Cloud Storage that are not associated with any active task.")) {
        return;
    }

    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Cleaning...`;
    
    try {
        const storageRef = firebase.storage().ref().child('task_images');
        const allFiles = await listAllFilesRecursively(storageRef);
        
        // Collect all currently referenced images
        const activeImages = new Set();
        state.tasks.forEach(t => {
            if (t.image && t.image.startsWith("https://firebasestorage.googleapis.com")) {
                activeImages.add(t.image);
            }
            if (t.publicationsList && t.publicationsList.length > 0) {
                t.publicationsList.forEach(pub => {
                    if (pub.image && pub.image.startsWith("https://firebasestorage.googleapis.com")) {
                        activeImages.add(pub.image);
                    }
                });
            }
        });
        
        let deletedCount = 0;
        const deletePromises = allFiles.map(async (itemRef) => {
            try {
                const downloadURL = await itemRef.getDownloadURL();
                if (!activeImages.has(downloadURL)) {
                    await itemRef.delete();
                    deletedCount++;
                }
            } catch (err) {
                console.error("Failed to process storage item:", itemRef.name, err);
            }
        });
        
        await Promise.all(deletePromises);
        
        btn.innerHTML = `<i class="fa-solid fa-check"></i> Cleaned ${deletedCount} Images!`;
        alert(`Clean up complete! Deleted ${deletedCount} orphaned images from storage.`);
        await updateStorageIndicator();
    } catch (err) {
        console.error("Storage clean up failed:", err);
        alert("Failed to clean up orphaned images: " + err.message);
    } finally {
        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = originalText;
        }, 3000);
    }
}

function switchClient(client) {
    // 1. Determine allowed clients for current user
    const allowedClients = getClientList().filter(c => getUserClientPermission(state.currentUserEmail, c) !== "None");
    const isUserAdmin = checkUserIsAdmin(state.currentUserEmail);
    
    // 2. If user has no access to any clients and is not an admin, lock them out with "Access Pending" overlay
    const accessPendingOverlay = document.getElementById("access-pending-overlay");
    const accessPendingEmail = document.getElementById("access-pending-email");
    
    if (state.currentUserEmail && allowedClients.length === 0 && !isUserAdmin) {
        if (accessPendingOverlay) {
            if (accessPendingEmail) accessPendingEmail.textContent = state.currentUserEmail;
            accessPendingOverlay.style.display = "flex";
        }
        return;
    } else {
        if (accessPendingOverlay) accessPendingOverlay.style.display = "none";
    }
    
    // 3. If user has no access to the requested client and is not an admin, redirect to first allowed client
    let targetClient = client;
    if (!isUserAdmin && allowedClients.length > 0 && !allowedClients.includes(client)) {
        targetClient = allowedClients[0];
    }
    
    // 3. Render client options in dropdown switcher UI dynamically
    renderClientSwitcher(document.getElementById("client-switcher-search")?.value || "");

    state.activeClient = targetClient;
    localStorage.setItem("activeClient", targetClient);
    loadReportExclusions();
    state.filters.type = "all";
    state.filters.center = "all";
    const filterTypeEl = document.getElementById("filter-type");
    if (filterTypeEl) filterTypeEl.value = "all";
    const filterCenterEl = document.getElementById("filter-center");
    if (filterCenterEl) filterCenterEl.value = "all";

    // Toggle center filter visibility
    const filterCenterGroup = document.getElementById("filter-center-group");
    if (filterCenterGroup) {
        if (targetClient === "iCode") {
            filterCenterGroup.classList.remove("hidden");
        } else {
            filterCenterGroup.classList.add("hidden");
        }
    }

    adjustClientSpecificOptions(targetClient);
    
    // Update UI Logos and Titles
    const activeLogo = document.getElementById("active-client-logo");
    const activeName = document.getElementById("active-client-name");
    const sidebarLogo = document.getElementById("sidebar-logo");
    const sidebarTitle = document.getElementById("sidebar-title");
    
    const logoSrc = getClientLogo(targetClient);
    const displayName = targetClient;
    
    if (activeLogo) activeLogo.src = logoSrc;
    if (activeName) activeName.textContent = displayName;
    if (sidebarLogo) sidebarLogo.src = logoSrc;
    if (sidebarTitle) sidebarTitle.textContent = displayName;

    const heroTitle = document.getElementById("hero-banner-title");
    if (heroTitle) {
        if (isPROnlyClient(targetClient)) {
            heroTitle.textContent = `${displayName} PR Analytics & Outputs`;
        } else {
            heroTitle.textContent = `${displayName} Creative Portfolio & Analytics`;
        }
    }
    
    const switcherActiveLogo = document.getElementById("switcher-active-logo");
    if (switcherActiveLogo) switcherActiveLogo.src = logoSrc;
    
    // Show/hide briefing warning and tab button in sidebar
    const briefingWarning = document.getElementById("briefing-client-warning");
    const briefingContent = document.getElementById("briefing-content-container");
    const briefingTabBtn = document.querySelector('.nav-btn[data-tab="briefing"]');
    
    if (targetClient === "RVNL") {
        if (briefingTabBtn) briefingTabBtn.style.display = "";
        if (briefingWarning) briefingWarning.classList.add("hidden");
        if (briefingContent) briefingContent.style.display = "block";
    } else {
        if (briefingTabBtn) briefingTabBtn.style.display = "none";
        if (briefingWarning) briefingWarning.classList.remove("hidden");
        if (briefingContent) briefingContent.style.display = "none";
        
        // Redirect to dashboard if the user was on the briefing tab
        if (state.activeTab === "briefing") {
            switchTab("dashboard");
        }
    }

    // Show/hide PR Monitor tab button in sidebar (TalentSprint and RVNL)
    const prMonitorTabBtn = document.getElementById("nav-btn-pr-monitor");
    if (targetClient === "TalentSprint" || targetClient === "RVNL") {
        if (prMonitorTabBtn) prMonitorTabBtn.style.display = "";
    } else {
        if (prMonitorTabBtn) prMonitorTabBtn.style.display = "none";
        if (state.activeTab === "pr-monitor") {
            switchTab("dashboard");
        }
    }
    
    // Update filter-status dropdown options dynamically
    const filterStatusSelect = document.getElementById("filter-status");
    if (filterStatusSelect) {
        if (targetClient === "RVNL" || targetClient === "Dynpro" || targetClient === "8th Sin") {
            filterStatusSelect.innerHTML = `
                <option value="all">All Statuses</option>
                <option value="In Progress">In Progress (Active)</option>
                <option value="WIP">🟡 WIP</option>
                <option value="Sent for internal approval">🟡 Sent for internal approval</option>
                <option value="Sent to client">🟡 Sent to client</option>
                <option value="Client Approval Pending">🟡 Client Approval Pending</option>
                <option value="Sent to journalist">🟡 Sent to journalist</option>
                <option value="On hold">🔴 On hold</option>
                <option value="Published/Closed">🟢 Published/Closed</option>
                <option value="Published directly by client">🟢 Published directly by client</option>
                <option value="Missed opportunity">🔴 Missed opportunity</option>
                <option value="Not used by client">🔴 Not used by client</option>
                <option value="Coverage did not appear">🔴 Coverage did not appear</option>
                <option value="Pending coverage">🟡 Pending coverage</option>
            `;
        } else {
            filterStatusSelect.innerHTML = `
                <option value="all">All Statuses</option>
                <option value="In Progress">In Progress (Active)</option>
                <option value="WIP">WIP</option>
                <option value="Sent for internal approval">Sent for internal approval</option>
                <option value="Sent to client">Sent to client</option>
                <option value="Client Approval Pending">Client Approval Pending</option>
                <option value="Sent to journalist">Sent to journalist</option>
                <option value="On hold">On hold</option>
                <option value="Published/Closed">Published/Closed</option>
                <option value="Not used by client">Not used by client</option>
                <option value="Coverage did not appear">Coverage did not appear</option>
                <option value="Pending coverage">Pending coverage</option>
            `;
        }
    }

    // Refresh all data displays
    populateOwnerFilter();
    updateDashboard();
    renderTracker();
    // Only regenerate report if the user is currently viewing the Report Builder tab
    // (it regenerates automatically when the user navigates to that tab via switchTab)
    if (state.activeTab === 'reports') generateReport();
    // Refresh PR Monitor if user is on the PR Monitor tab during client switch
    if (state.activeTab === 'pr-monitor') initPrMonitorTab();
    if (state.activeTab === 'resource-hub') initResourceHubTab();
    // Only recalculate storage stats if user is on Settings tab
    // (avoids expensive Firebase Storage network calls on every client switch)
    if (state.activeTab === 'settings') updateStorageIndicator();

    // Check if code has changed on the server
    checkCodeUpdate();

    // Show pending notifications for this workspace that happened while the user was away
    if (state.pendingNotifications && state.pendingNotifications[targetClient] && state.pendingNotifications[targetClient].length > 0) {
        const count = state.pendingNotifications[targetClient].length;
        if (count > 2) {
            showToast("🔔 Updates While Away", `${count} tasks were created, updated, or deleted in this workspace while you were away.`, 5000);
        } else {
            state.pendingNotifications[targetClient].forEach(notif => {
                let notifTitle = "🔄 Task Updated";
                let notifBody = `"${notif.title}" was updated while you were away.`;
                if (notif.type === 'added') {
                    notifTitle = "➕ Task Added";
                    notifBody = `"${notif.title}" was created while you were away.`;
                } else if (notif.type === 'removed') {
                    notifTitle = "🗑️ Task Deleted";
                    notifBody = `"${notif.title}" was deleted while you were away.`;
                }
                showToast(notifTitle, notifBody, 4000);
            });
        }
        // Clear queue for this client
        state.pendingNotifications[targetClient] = [];
    }
}
// Reset all search and drop-down filters
function resetFilters() {
    const currentMonth = getCurrentMonthStr();
    document.getElementById("filter-type").value = "all";
    document.getElementById("filter-month").value = currentMonth;
    document.getElementById("filter-status").value = "all";
    document.getElementById("filter-owner").value = "all";
    const filterCenterEl = document.getElementById("filter-center");
    if (filterCenterEl) filterCenterEl.value = "all";
    document.getElementById("global-search").value = "";
    
    state.filters = {
        type: 'all',
        month: currentMonth,
        status: 'all',
        owner: 'all',
        center: 'all',
        search: ''
    };
    state.currentPage = 1;
    renderTracker();
}

// Switch between navigation tabs
function switchTab(tabName) {
    if (tabName === 'briefing' || tabName === 'resource-hub') {
        const devEmails = ["sanjam@candour.co.in", "stutio2465@gmail.com", "lovina@candour.co.in"];
        if (!devEmails.includes(state.currentUserEmail)) {
            tabName = 'dashboard';
        }
    }
    state.activeTab = tabName;
    document.querySelectorAll(".nav-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
    });
    document.querySelectorAll(".tab-content").forEach(tab => {
        tab.classList.toggle("active", tab.id === tabName);
    });

    if (tabName === 'dashboard') {
        updateDashboard();
    } else if (tabName === 'tracker') {
        renderTracker();
    } else if (tabName === 'reports') {
        generateReport(); // Pre-generate default report
    } else if (tabName === 'briefing') {
        initBriefingTab();
    } else if (tabName === 'pr-monitor') {
        initPrMonitorTab();
    } else if (tabName === 'resource-hub') {
        initResourceHubTab();
    } else if (tabName === 'settings') {
        checkSettingsPasswordState();
    }

    // Auto-lock settings tab when switching away to another page
    if (tabName !== 'settings') {
        lockSettingsTabSilently();
    }
}

// Password Security logic for Backup & Settings Tab
function checkSettingsPasswordState() {
    if (state.settingsPassword === undefined) {
        // Wait for Firestore to load the password
        const statusText = document.getElementById("lock-screen-status");
        if (statusText) statusText.textContent = "Loading configuration from database...";
        return;
    }
    const password = state.settingsPassword;
    const lockScreen = document.getElementById("settings-lock-screen");
    const actualContent = document.getElementById("settings-actual-content");
    const passwordInput = document.getElementById("settings-password-input");
    const statusText = document.getElementById("lock-screen-status");
    const titleText = document.getElementById("lock-screen-title");
    const descText = document.getElementById("lock-screen-desc");
    const unlockBtn = document.getElementById("unlock-settings-btn");
    const lockIcon = document.getElementById("lock-screen-icon");
    const removeBtn = document.getElementById("remove-password-btn");
    const passwordStatus = document.getElementById("password-control-status");
    
    if (!lockScreen || !actualContent) return;
    
    statusText.textContent = "";
    passwordInput.value = "";
    
    if (!password) {
        // No password set yet, prompt to create one
        lockScreen.classList.remove("hidden");
        actualContent.style.display = "none";
        titleText.textContent = "Set Admin Password";
        descText.textContent = "Please set a password to secure your Admin Panel & settings.";
        unlockBtn.textContent = "Set Password";
        lockIcon.className = "fa-solid fa-lock-open";
        lockIcon.style.color = "var(--accent-amber)";
        if (removeBtn) removeBtn.style.display = "none";
        if (passwordStatus) passwordStatus.textContent = "No password configuration set. Panel is currently open.";
    } else {
        // Password is set, show lock overlay screen
        lockScreen.classList.remove("hidden");
        actualContent.style.display = "none";
        titleText.textContent = "Admin Panel Protected";
        descText.textContent = "Please enter your password to access the Admin Panel & Controls.";
        unlockBtn.textContent = "Unlock Panel";
        lockIcon.className = "fa-solid fa-lock";
        lockIcon.style.color = "var(--accent-purple)";
        if (removeBtn) removeBtn.style.display = "inline-block";
        if (passwordStatus) passwordStatus.textContent = "Password lock is currently active.";
    }
}

function lockSettingsTabSilently() {
    const lockScreen = document.getElementById("settings-lock-screen");
    const actualContent = document.getElementById("settings-actual-content");
    if (lockScreen && actualContent) {
        lockScreen.classList.remove("hidden");
        actualContent.style.display = "none";
    }
}

async function handleSettingsUnlockSubmit() {
    const password = state.settingsPassword;
    const passwordInput = document.getElementById("settings-password-input");
    const statusText = document.getElementById("lock-screen-status");
    const lockScreen = document.getElementById("settings-lock-screen");
    const actualContent = document.getElementById("settings-actual-content");
    
    if (!passwordInput || !statusText || !lockScreen || !actualContent) return;
    
    const inputVal = passwordInput.value.trim();
    if (!inputVal) {
        statusText.textContent = "Password cannot be empty.";
        return;
    }
    
    if (!password) {
        // Setting password for the first time
        setSyncStatus('saving');
        try {
            state.settingsPassword = inputVal;
            // Save to Firestore
            await db.collection('rvnl_tracker').doc('settings_config').set({
                password: inputVal,
                lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            // Also keep in localStorage as a backup
            localStorage.setItem("rvnl_settings_password", inputVal);
            setSyncStatus('synced');
            alert("Access password set successfully!");
            lockScreen.classList.add("hidden");
            actualContent.style.display = "block";
            updateStorageIndicator();
            renderPermissionsMatrix();
        } catch (err) {
            console.error('Error saving password:', err);
            statusText.textContent = "Failed to save password to database. Please try again.";
            setSyncStatus('offline');
        }
    } else {
        // Verification mode
        if (inputVal === password) {
            lockScreen.classList.add("hidden");
            actualContent.style.display = "block";
            updateStorageIndicator();
            renderPermissionsMatrix();
        } else {
            statusText.textContent = "Incorrect password. Access denied.";
            passwordInput.value = "";
        }
    }
}

async function handleUpdatePassword() {
    const changeInput = document.getElementById("change-password-input");
    if (!changeInput) return;
    
    const newPass = changeInput.value.trim();
    if (!newPass) {
        alert("Please enter a valid password.");
        return;
    }
    
    setSyncStatus('saving');
    try {
        state.settingsPassword = newPass;
        // Save to Firestore
        await db.collection('rvnl_tracker').doc('settings_config').set({
            password: newPass,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
        // Also keep in localStorage as a backup
        localStorage.setItem("rvnl_settings_password", newPass);
        setSyncStatus('synced');
        alert("Backup & Data access password updated successfully!");
        changeInput.value = "";
        checkSettingsPasswordState();
    } catch (err) {
        console.error('Error updating password:', err);
        alert("Failed to update password in database. Please check your connection and try again.");
        setSyncStatus('offline');
    }
}

async function handleRemovePassword() {
    if (confirm("Are you sure you want to disable the password lock? Anyone will be able to access the Backup & Data tab.")) {
        setSyncStatus('saving');
        try {
            state.settingsPassword = null;
            // Clear password in Firestore
            await db.collection('rvnl_tracker').doc('settings_config').set({
                password: "",
                lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
            }, { merge: true });
            // Remove from local storage
            localStorage.removeItem("rvnl_settings_password");
            setSyncStatus('synced');
            alert("Password lock removed successfully!");
            checkSettingsPasswordState();
        } catch (err) {
            console.error('Error removing password:', err);
            alert("Failed to remove password from database. Please check your connection and try again.");
            setSyncStatus('offline');
        }
    }
}

// Switch between Table and Kanban Board views in Tracker
function switchView(viewName) {
    state.activeView = viewName;
    document.getElementById("view-table-btn").classList.toggle("active", viewName === "table");
    document.getElementById("view-kanban-btn").classList.toggle("active", viewName === "kanban");
    
    document.getElementById("table-view-container").classList.toggle("hidden", viewName !== "table");
    document.getElementById("kanban-view-container").classList.toggle("hidden", viewName !== "kanban");
    
    renderTracker();
}

// Helper to show/hide PR specific fields in task form
function togglePRFormFields(type) {
    const prFields = document.getElementById("pr-only-fields");
    const subTypeSelect = document.getElementById("task-sub-type");
    const lblSubType = document.getElementById("lbl-sub-type");
    const prPubsSection = document.getElementById("pr-publications-section");
    const prSpokespersonsSection = document.getElementById("pr-spokespersons-section");
    const prCampaignTypeSection = document.getElementById("pr-campaign-type-section");
    const prMetaRow = document.getElementById("pr-meta-row");
    
    const liveLinkGroup = document.getElementById("task-live-link").closest(".form-group");
    const canvaLinkGroup = document.getElementById("task-canva-link").closest(".form-group");
    const imageGroup = document.getElementById("task-image-file").closest(".form-group");
    const oldPubGroup = document.getElementById("task-publication").closest(".form-group");
    const spokespersonGroup = document.getElementById("task-spokesperson").closest(".form-group");
    
    const taskWeekGroup = document.getElementById("task-week").closest(".form-group");
    const taskMonthGroup = document.getElementById("task-month").closest(".form-group");
    const taskDateGroup = document.getElementById("task-date").closest(".form-group");
    const taskStatusSelect = document.getElementById("task-status");

    const lblTargetCompDate = document.querySelector('label[for="task-target-completion-date"]');
    const lblOppDeadline = document.querySelector('label[for="task-opportunity-deadline"]');
    if (lblTargetCompDate && lblOppDeadline) {
        if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
            lblTargetCompDate.textContent = "Activity initiated on";
            lblOppDeadline.textContent = "Activity closed";
        } else {
            lblTargetCompDate.textContent = "Target Completion Date";
            lblOppDeadline.textContent = "Opportunity Deadline";
        }
    }

    const remarksGroup = document.getElementById("remarks-form-group");
    const refLinksSection = document.getElementById("ref-links-section");

    // Always reset remarks and reference links visibility to show
    if (remarksGroup) remarksGroup.classList.remove("hidden");
    if (refLinksSection) refLinksSection.classList.remove("hidden");

    // Always show sub-type group first (will be hidden for Social Media)
    const subTypeGroupEl = subTypeSelect.closest('.form-group');
    if (subTypeGroupEl) subTypeGroupEl.classList.remove('hidden');

    const dcFields = document.getElementById("digital-campaigns-only-fields");
    if (dcFields) {
        if (type === "Digital Campaigns") {
            dcFields.classList.remove("hidden");
        } else {
            dcFields.classList.add("hidden");
        }
    }

    const greenshineCampaignGroup = document.getElementById("greenshine-campaign-group");
    if (greenshineCampaignGroup) {
        if (type === "Digital Campaigns") {
            greenshineCampaignGroup.classList.remove("hidden");
        } else {
            greenshineCampaignGroup.classList.add("hidden");
        }
    }

    if (type === "Digital Campaigns") {
        if (taskStatusSelect) {
            taskStatusSelect.innerHTML = `
                <option value="WIP">WIP</option>
                <option value="Sent for internal approval">Sent for internal approval</option>
                <option value="Sent to client">Sent to client</option>
                <option value="Client Approval Pending">Client Approval Pending</option>
                <option value="Published/Closed">Published/Closed</option>
                <option value="Not used by client">Not used by client</option>
            `;
        }
        prFields.classList.add("hidden");
        prPubsSection.classList.add("hidden");
        if (prMetaRow) prMetaRow.classList.add("hidden");
        if (liveLinkGroup) liveLinkGroup.classList.add("hidden");
        if (canvaLinkGroup) canvaLinkGroup.classList.add("hidden");
        if (imageGroup) {
            imageGroup.classList.remove("hidden");
            const mainLabel = imageGroup.querySelector("label:not([id])");
            if (mainLabel) mainLabel.innerHTML = `<i class="fa-solid fa-image"></i> Ad Creative Image / Screenshot`;
            const uploadBtn = document.getElementById("upload-label");
            if (uploadBtn) uploadBtn.innerHTML = `<i class="fa-solid fa-upload"></i> Upload Ad Creative`;
        }
        if (taskWeekGroup) taskWeekGroup.classList.remove("hidden");
        if (taskDateGroup) taskDateGroup.classList.remove("hidden");
        if (taskMonthGroup) taskMonthGroup.className = "form-group col-6";
        if (oldPubGroup) oldPubGroup.classList.add("hidden");
        if (spokespersonGroup) spokespersonGroup.classList.add("hidden");

        const subTypeGroup = subTypeSelect.closest('.form-group');
        if (subTypeGroup) subTypeGroup.classList.add('hidden');
        subTypeSelect.innerHTML = `<option value="Digital Campaign">Digital Campaign</option>`;
        return;
    }

    if (state.activeClient === "iCode") {
        if (taskStatusSelect) {
            taskStatusSelect.innerHTML = `
                <option value="WIP">WIP</option>
                <option value="Sent for internal approval">Sent for internal approval</option>
                <option value="Sent to client">Sent to client</option>
                <option value="Client Approval Pending">Client Approval Pending</option>
                <option value="Published/Closed">Published/Closed</option>
                <option value="Not used by client">Not used by client</option>
            `;
        }
        prFields.classList.add("hidden");
        prPubsSection.classList.add("hidden");
        if (prMetaRow) prMetaRow.classList.add("hidden");
        if (liveLinkGroup) liveLinkGroup.classList.remove("hidden");
        if (canvaLinkGroup) canvaLinkGroup.classList.remove("hidden");
        if (imageGroup) {
            imageGroup.classList.remove("hidden");
            const mainLabel = imageGroup.querySelector("label:not([id])");
            if (mainLabel) mainLabel.innerHTML = `<i class="fa-solid fa-image"></i> Press Clipping / Image Attachment`;
            const uploadBtn = document.getElementById("upload-label");
            if (uploadBtn) uploadBtn.innerHTML = `<i class="fa-solid fa-upload"></i> Upload Clipping (Cloud Storage)`;
        }
        if (taskWeekGroup) taskWeekGroup.classList.remove("hidden");
        if (taskDateGroup) taskDateGroup.classList.remove("hidden");
        if (taskMonthGroup) taskMonthGroup.className = "form-group col-6";
        lblSubType.textContent = "Creative Format";
        subTypeSelect.innerHTML = `
            <option value="Social Media Post">Social Media Post</option>
            <option value="Reel">Reel</option>
            <option value="Video">Video</option>
            <option value="Story">Story</option>
            <option value="Other">Other</option>
        `;
        return;
    }

    if (type === "PR Update") {
        if (taskStatusSelect) {
            if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
                taskStatusSelect.innerHTML = `
                    <option value="WIP">🟡 WIP</option>
                    <option value="Sent for internal approval">🟡 Sent for internal approval</option>
                    <option value="Sent to client">🟡 Sent to client</option>
                    <option value="Client Approval Pending">🟡 Client Approval Pending</option>
                    <option value="Sent to journalist">🟡 Sent to journalist</option>
                    <option value="On hold">🔴 On hold</option>
                    <option value="Published/Closed">🟢 Published/Closed</option>
                    <option value="Published directly by client">🟢 Published directly by client</option>
                    <option value="Missed opportunity">🔴 Missed opportunity</option>
                    <option value="Not used by client">🔴 Not used by client</option>
                    <option value="Coverage did not appear">🔴 Coverage did not appear</option>
                    <option value="Pending coverage">🟡 Pending coverage</option>
                `;
            } else {
                taskStatusSelect.innerHTML = `
                    <option value="WIP">WIP</option>
                    <option value="Sent for internal approval">Sent for internal approval</option>
                    <option value="Sent to client">Sent to client</option>
                    <option value="Client Approval Pending">Client Approval Pending</option>
                    <option value="Sent to journalist">Sent to journalist</option>
                    <option value="On hold">On hold</option>
                    <option value="Published/Closed">Published/Closed</option>
                    <option value="Published directly by client">Published directly by client</option>
                    <option value="Missed opportunity">Missed opportunity</option>
                    <option value="Not used by client">Not used by client</option>
                    <option value="Coverage did not appear">Coverage did not appear</option>
                    <option value="Pending coverage">Pending coverage</option>
                `;
            }
        }
        prFields.classList.remove("hidden");
        prPubsSection.classList.remove("hidden");
        if (prMetaRow) prMetaRow.classList.remove("hidden");
        
        // Hide Remarks & Notes and Reference Links for PR Update
        if (remarksGroup) remarksGroup.classList.add("hidden");
        if (refLinksSection) refLinksSection.classList.add("hidden");

        // Hide standard singular fields for PR
        if (liveLinkGroup) liveLinkGroup.classList.add("hidden");
        if (canvaLinkGroup) canvaLinkGroup.classList.add("hidden");
        if (imageGroup) imageGroup.classList.add("hidden");
        if (taskWeekGroup) taskWeekGroup.classList.remove("hidden");
        if (taskDateGroup) taskDateGroup.classList.add("hidden");
        if (taskMonthGroup) taskMonthGroup.className = "form-group col-6";
        if (oldPubGroup) oldPubGroup.classList.add("hidden");
        if (spokespersonGroup) spokespersonGroup.classList.add("hidden");

        lblSubType.textContent = "PR Category";
        subTypeSelect.innerHTML = `
            <option value="Press Release">Press Release</option>
            <option value="Interview">Interview</option>
            <option value="Byline or Authored Article">Byline or Authored Article</option>
            <option value="Press Conference or Roundtable">Press Conference or Roundtable</option>
            <option value="Leadership Profiling">Leadership Profiling</option>
            <option value="Award Nomination">Award Nomination</option>
            <option value="Speaking Opportunity">Speaking Opportunity</option>
            <option value="Reactive Statement/Industry Story">Reactive Statement/Industry Story</option>
            <option value="Event coverage">Event Coverage</option>
            <option value="Podcasts">Podcasts</option>
            <option value="Documents">Documents</option>
            <option value="Other">Other</option>
        `;
    } else if (type === "Social Media") {
        if (taskStatusSelect) {
            taskStatusSelect.innerHTML = `
                <option value="WIP">WIP</option>
                <option value="Sent for internal approval">Sent for internal approval</option>
                <option value="Sent to client">Sent to client</option>
                <option value="Client Approval Pending">Client Approval Pending</option>
                <option value="Published/Closed">Published/Closed</option>
                <option value="Not used by client">Not used by client</option>
            `;
        }
        prFields.classList.add("hidden");
        prPubsSection.classList.add("hidden");
        if (prMetaRow) prMetaRow.classList.add("hidden");
        if (liveLinkGroup) liveLinkGroup.classList.remove("hidden");
        if (canvaLinkGroup) canvaLinkGroup.classList.remove("hidden");
        if (imageGroup) {
            imageGroup.classList.remove("hidden");
            const mainLabel = imageGroup.querySelector("label:not([id])");
            if (mainLabel) mainLabel.innerHTML = `<i class="fa-solid fa-image"></i> Press Clipping / Image Attachment`;
            const uploadBtn = document.getElementById("upload-label");
            if (uploadBtn) uploadBtn.innerHTML = `<i class="fa-solid fa-upload"></i> Upload Clipping (Cloud Storage)`;
        }
        if (taskWeekGroup) taskWeekGroup.classList.remove("hidden");
        if (taskDateGroup) taskDateGroup.classList.remove("hidden");
        if (taskMonthGroup) taskMonthGroup.className = "form-group col-6";
        if (oldPubGroup) {
            oldPubGroup.classList.remove("hidden");
            if (spokespersonGroup) {
                spokespersonGroup.classList.remove("hidden");
                spokespersonGroup.className = "form-group col-6";
            }
        }
        
        // Social media posts go to ALL platforms — hide sub-type selector
        const subTypeGroup = subTypeSelect.closest('.form-group');
        if (subTypeGroup) subTypeGroup.classList.add('hidden');
        subTypeSelect.innerHTML = `<option value="All Platforms">All Platforms</option>`;
        return; // early return to avoid showing sub-type group below
    } else {
        if (taskStatusSelect) {
            taskStatusSelect.innerHTML = `
                <option value="WIP">WIP</option>
                <option value="Sent for internal approval">Sent for internal approval</option>
                <option value="Sent to client">Sent to client</option>
                <option value="Client Approval Pending">Client Approval Pending</option>
                <option value="Published/Closed">Published/Closed</option>
                <option value="Not used by client">Not used by client</option>
            `;
        }
        prFields.classList.add("hidden");
        prPubsSection.classList.add("hidden");
        if (prMetaRow) prMetaRow.classList.add("hidden");
        if (liveLinkGroup) liveLinkGroup.classList.remove("hidden");
        if (canvaLinkGroup) canvaLinkGroup.classList.remove("hidden");
        if (imageGroup) {
            imageGroup.classList.remove("hidden");
            const mainLabel = imageGroup.querySelector("label:not([id])");
            if (mainLabel) mainLabel.innerHTML = `<i class="fa-solid fa-image"></i> Press Clipping / Image Attachment`;
            const uploadBtn = document.getElementById("upload-label");
            if (uploadBtn) uploadBtn.innerHTML = `<i class="fa-solid fa-upload"></i> Upload Clipping (Cloud Storage)`;
        }
        if (taskWeekGroup) taskWeekGroup.classList.remove("hidden");
        if (taskDateGroup) taskDateGroup.classList.remove("hidden");
        if (taskMonthGroup) taskMonthGroup.className = "form-group col-6";
        if (oldPubGroup) {
            oldPubGroup.classList.remove("hidden");
            if (spokespersonGroup) {
                spokespersonGroup.classList.remove("hidden");
                spokespersonGroup.className = "form-group col-6";
            }
        }
        
        lblSubType.textContent = "Asset Sub-category";
        const isGreenshine = (state.activeClient === "Greenshine Solar");
        const otherOptionLabel = isGreenshine ? "BTL Activity (Other / Misc)" : "Other / Misc";
        subTypeSelect.innerHTML = `
            <option value="Print Ad">Print Ad</option>
            <option value="Newsletter">Newsletter</option>
            <option value="Video">Video</option>
            <option value="Blog">Blog</option>
            <option value="Website">Website</option>
            <option value="Brochure">Brochure</option>
            <option value="Reports">Reports</option>
            <option value="Banner">Banner / Standee</option>
            <option value="Other">${otherOptionLabel}</option>
        `;
    }
}

// Handle pasting image from clipboard directly into a specific publication row
async function handleClipboardPasteForPublication(file, idx, rowEl) {
    const statusEl = rowEl.querySelector(".pub-upload-status");
    const percentEl = rowEl.querySelector(".pub-upload-percent");
    const barEl = rowEl.querySelector(".pub-upload-progress-bar");
    const textEl = rowEl.querySelector(".pub-upload-text");
    
    if (statusEl) {
        if (textEl) textEl.textContent = "Uploading clipboard clipping...";
        if (percentEl) percentEl.textContent = "0%";
        if (barEl) barEl.style.width = "0%";
        statusEl.style.display = "block";
    }
    
    const uploadId = `pub_clipboard_${idx}_${Date.now()}`;
    state.activeUploads.add(uploadId);
    updateDrawerButtonsState();
    
    try {
        const taskTitle = document.getElementById("task-title").value || "PR_Coverage";
        const client = state.activeClient || "General";
        const name = `clipboard_screenshot_${Date.now()}.jpg`;
        const clipboardFile = new File([file], name, { type: file.type });
        const downloadURL = await uploadImageToStorage(clipboardFile, client, taskTitle, (progress) => {
            if (percentEl) percentEl.textContent = `${Math.round(progress)}%`;
            if (barEl) barEl.style.width = `${progress}%`;
        });
        
        state.currentTaskPublications[idx].image = downloadURL;
        if (statusEl) statusEl.style.display = "none";
        renderDrawerPublications();
    } catch (err) {
        console.error("Publication clipboard paste failed:", err);
        alert("Upload failed: " + err.message);
        if (statusEl) statusEl.style.display = "none";
    } finally {
        state.activeUploads.delete(uploadId);
        updateDrawerButtonsState();
    }
}

window.togglePubDetails = function(idx) {
    const pub = state.currentTaskPublications[idx];
    if (pub) {
        pub._isExpanded = !(pub._isExpanded || false);
        renderDrawerPublications();
    }
};

window.removePubRow = function(idx) {
    state.currentTaskPublications.splice(idx, 1);
    renderDrawerPublications();
};

// Render publications list inside the task drawer
function renderDrawerPublications() {
    const container = document.getElementById("pr-publications-container");
    if (!container) return;
    container.innerHTML = "";

    const list = state.currentTaskPublications || [];

    // Toggle drawer expansion class based on whether any publication detail row is expanded
    const drawer = document.querySelector("#task-drawer-overlay .task-drawer");
    if (drawer) {
        const hasExpandedPub = list.some(pub => pub._isExpanded);
        if (hasExpandedPub) {
            drawer.classList.add("expanded");
        } else {
            drawer.classList.remove("expanded");
        }
    }

    if (list.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 12px; color: var(--text-muted); font-size: 12px; background: rgba(255, 255, 255, 0.02); border: 1px dashed var(--border-color); border-radius: 8px;">No publications added yet. Click "Add Publication" to list coverages.</div>`;
        return;
    }

    list.forEach((pub, idx) => {
        const row = document.createElement("div");
        row.className = "pr-pub-row";
        row.style.cssText = "background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; gap: 12px; position: relative;";
        
        const isExpanded = pub._isExpanded || false;
        
        row.innerHTML = `
            <button type="button" onclick="removePubRow(${idx})" class="btn-remove-pub" data-index="${idx}" style="position: absolute; top: 10px; right: 10px; background: none; border: none; color: var(--accent-red); cursor: pointer; font-size: 13px;" title="Remove Publication">
                <i class="fa-solid fa-trash"></i>
            </button>
            
            <!-- Row 1: Core Fields -->
            <div style="display: flex; gap: 10px; width: 100%; margin-bottom: 0; align-items: flex-end;">
                <div style="flex: 1.5; min-width: 0;">
                    <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Publication Name</label>
                    <input type="text" class="pub-name-input" data-index="${idx}" value="${pub.name || ''}" placeholder="e.g. The Hindu" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                </div>
                <div style="flex: 2; min-width: 0;">
                    <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Headline</label>
                    <input type="text" class="pub-headline-input" data-index="${idx}" value="${pub.headline || ''}" placeholder="e.g. Greenshine Solar Launches New Plant" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                </div>
                <div style="flex: 2; min-width: 0;">
                    <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Live / Verification Link</label>
                    <input type="url" class="pub-link-input" data-index="${idx}" value="${pub.link || ''}" placeholder="https://..." style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                </div>
                <div style="flex: 1; min-width: 0;">
                    <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Pub Date</label>
                    <input type="text" class="pub-date-input" data-index="${idx}" value="${pub.date || ''}" placeholder="e.g. 5th June" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                </div>
                <button type="button" onclick="togglePubDetails(${idx})" class="btn-toggle-pub-details btn btn-secondary btn-sm" data-index="${idx}" style="height: 36px; padding: 0 10px; display: flex; align-items: center; justify-content: center; border-radius: 8px; font-size: 12px; gap: 4px; font-weight: 600; white-space: nowrap; margin-bottom: 0;" title="${isExpanded ? 'Hide Details' : 'Show Details'}">
                    <i class="fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'}"></i>
                    <span>${isExpanded ? 'Less' : 'More'}</span>
                </button>
            </div>
            
            <!-- Collapsible details container -->
            <div class="pub-details-collapsible ${isExpanded ? '' : 'hidden'}" style="display: flex; flex-direction: column; gap: 12px; border-top: 1px dashed var(--border-color); padding-top: 12px; margin-top: 4px;">
                
                <!-- Row 2: Coverage Type, Journalist, Tier -->
                <div style="display: flex; gap: 10px; width: 100%; margin-bottom: 0;">
                    <div style="flex: 1; min-width: 0;">
                        <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Coverage Type</label>
                        <select class="pub-coverage-type-select" data-index="${idx}" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                            <option value="">-- Select Type --</option>
                            <option value="Print" ${pub.coverageType === 'Print' ? 'selected' : ''}>Print</option>
                            <option value="Online" ${pub.coverageType === 'Online' ? 'selected' : ''}>Online</option>
                            <option value="Television" ${pub.coverageType === 'Television' ? 'selected' : ''}>Television</option>
                            <option value="Podcast" ${pub.coverageType === 'Podcast' ? 'selected' : ''}>Podcast</option>
                            <option value="Social" ${pub.coverageType === 'Social' ? 'selected' : ''}>Social</option>
                        </select>
                    </div>
                    <div style="flex: 1.5; min-width: 0;">
                        <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Journalist Name</label>
                        <input type="text" class="pub-journalist-input" data-index="${idx}" value="${pub.journalist || ''}" placeholder="e.g. Jane Doe" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                    </div>
                    <div style="flex: 1; min-width: 0;">
                        <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Publication Tier</label>
                        <select class="pub-tier-select" data-index="${idx}" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                            <option value="">-- Select Tier --</option>
                            <option value="Tier 1" ${pub.tier === 'Tier 1' ? 'selected' : ''}>Tier 1</option>
                            <option value="Tier 2" ${pub.tier === 'Tier 2' ? 'selected' : ''}>Tier 2</option>
                            <option value="Tier 3" ${pub.tier === 'Tier 3' ? 'selected' : ''}>Tier 3</option>
                            <option value="Other" ${pub.tier === 'Other' ? 'selected' : ''}>Other</option>
                        </select>
                    </div>
                </div>
                
                <!-- Row 3: Sentiment, Syndication, Generated by Agency -->
                <div style="display: flex; gap: 10px; width: 100%; margin-bottom: 0;">
                    <div style="flex: 1; min-width: 0;">
                        <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Sentiment</label>
                        <select class="pub-sentiment-select" data-index="${idx}" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                            <option value="">-- Select Sentiment --</option>
                            <option value="Positive" ${pub.sentiment === 'Positive' ? 'selected' : ''}>Positive</option>
                            <option value="Neutral" ${pub.sentiment === 'Neutral' ? 'selected' : ''}>Neutral</option>
                            <option value="Negative" ${pub.sentiment === 'Negative' ? 'selected' : ''}>Negative</option>
                        </select>
                    </div>
                    <div style="flex: 1; min-width: 0;">
                        <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Syndication / Own</label>
                        <select class="pub-syndication-select" data-index="${idx}" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                            <option value="">-- Select Option --</option>
                            <option value="Own" ${pub.syndication === 'Own' ? 'selected' : ''}>Own</option>
                            <option value="Syndication" ${pub.syndication === 'Syndication' ? 'selected' : ''}>Syndication</option>
                        </select>
                    </div>
                    <div style="flex: 1; min-width: 0;">
                        <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Generated by Agency</label>
                        <select class="pub-agency-generated-select" data-index="${idx}" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                            <option value="">-- Select Option --</option>
                            <option value="Yes" ${pub.agencyGenerated === 'Yes' ? 'selected' : ''}>Yes</option>
                            <option value="No" ${pub.agencyGenerated === 'No' ? 'selected' : ''}>No</option>
                        </select>
                    </div>
                </div>

                <!-- Row 4: Key Messages -->
                <div style="width: 100%; margin-bottom: 0;">
                    <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Key Messages</label>
                    <input type="text" class="pub-key-messages-input" data-index="${idx}" value="${pub.keyMessages || ''}" placeholder="e.g. Focus on clean energy, sustainable operations, expansion" style="width: 100%; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                </div>
                
                <!-- Row 5: Press Clipping Image (Existing) -->
                <div class="form-group" style="margin-bottom: 0;">
                    <label style="font-size: 11px; margin-bottom: 4px; display: block; font-weight: 500;">Press Clipping Image</label>
                    <div style="display: flex; gap: 10px; align-items: center;">
                        <input type="file" class="pub-file-input" id="pub-file-${pub.id}" data-index="${idx}" accept="image/*" style="display: none;">
                        <label for="pub-file-${pub.id}" class="btn btn-secondary btn-sm" style="font-size: 11px; padding: 6px 12px; height: 32px; display: flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer; border-radius: 8px; margin: 0; box-sizing: border-box; white-space: nowrap;"><i class="fa-solid fa-upload"></i> Upload Image</label>
                        <input type="text" class="pub-image-url-input" data-index="${idx}" value="${pub.image || ''}" placeholder="Or enter Image URL / Paste (Ctrl+V) image..." style="flex: 1; font-size: 12px; padding: 6px 10px; height: 32px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
                        
                        ${pub.image ? `
                        <div class="pub-img-preview-container" style="position: relative; width: 32px; height: 32px; border-radius: 6px; border: 1px solid var(--border-color); overflow: hidden; background: var(--bg-primary); flex-shrink: 0;">
                            <img src="${pub.image}" style="width: 100%; height: 100%; object-fit: cover;">
                            <div class="pub-img-preview-overlay" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s; cursor: pointer;" onclick="viewImageInNewWindow('${pub.image}')">
                                <i class="fa-solid fa-eye" style="font-size: 10px; color: #fff;"></i>
                            </div>
                        </div>` : ''}
                    </div>
                    <div style="font-size: 10px; color: var(--text-muted); margin-top: 4.5px; display: flex; align-items: center; gap: 4px;">
                        <i class="fa-solid fa-circle-info" style="font-size: 9px; color: var(--accent-blue);"></i>
                        <span>Tip: Click here and press <strong>Ctrl+V</strong> to paste copied image.</span>
                    </div>
                    <div class="pub-upload-status" style="font-size: 10.5px; color: var(--accent-blue); font-weight: 500; margin-top: 4px; display: none;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                            <span class="pub-upload-text">Uploading clipping to storage...</span>
                            <span class="pub-upload-percent">0%</span>
                        </div>
                        <div class="pub-upload-progress-container">
                            <div class="pub-upload-progress-bar"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add hover effects for eye preview
        const previewCont = row.querySelector(".pub-img-preview-container");
        if (previewCont) {
            const overlay = previewCont.querySelector(".pub-img-preview-overlay");
            previewCont.addEventListener("mouseenter", () => overlay.style.opacity = "1");
            previewCont.addEventListener("mouseleave", () => overlay.style.opacity = "0");
        }
        
        container.appendChild(row);
    });

    // Wire up events for inputs and buttons inside the newly rendered rows
    container.querySelectorAll(".pub-name-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].name = e.target.value;
        });
    });

    container.querySelectorAll(".pub-headline-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].headline = e.target.value;
        });
    });

    container.querySelectorAll(".pub-link-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].link = e.target.value;
        });
    });

    container.querySelectorAll(".pub-date-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].date = e.target.value;
        });
    });

    container.querySelectorAll(".pub-coverage-type-select").forEach(select => {
        select.addEventListener("change", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].coverageType = e.target.value;
        });
    });

    container.querySelectorAll(".pub-journalist-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].journalist = e.target.value;
        });
    });

    container.querySelectorAll(".pub-tier-select").forEach(select => {
        select.addEventListener("change", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].tier = e.target.value;
        });
    });

    container.querySelectorAll(".pub-sentiment-select").forEach(select => {
        select.addEventListener("change", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].sentiment = e.target.value;
        });
    });

    container.querySelectorAll(".pub-syndication-select").forEach(select => {
        select.addEventListener("change", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].syndication = e.target.value;
        });
    });

    container.querySelectorAll(".pub-agency-generated-select").forEach(select => {
        select.addEventListener("change", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].agencyGenerated = e.target.value;
        });
    });

    container.querySelectorAll(".pub-key-messages-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].keyMessages = e.target.value;
        });
    });


    container.querySelectorAll(".pub-image-url-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskPublications[idx].image = e.target.value;
            // Update preview thumbnail if URL changes
            setTimeout(() => {
                if (document.activeElement !== input) {
                    renderDrawerPublications();
                }
            }, 1500);
        });
        input.addEventListener("blur", () => {
            renderDrawerPublications();
        });
    });

    container.querySelectorAll(".pub-file-input").forEach(input => {
        input.addEventListener("change", async (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            const file = e.target.files[0];
            if (!file) return;
            
            const rowEl = e.target.closest(".pr-pub-row");
            const statusEl = rowEl.querySelector(".pub-upload-status");
            const percentEl = rowEl.querySelector(".pub-upload-percent");
            const barEl = rowEl.querySelector(".pub-upload-progress-bar");
            const textEl = rowEl.querySelector(".pub-upload-text");
            
            if (statusEl) {
                if (textEl) textEl.textContent = "Uploading clipping to storage...";
                if (percentEl) percentEl.textContent = "0%";
                if (barEl) barEl.style.width = "0%";
                statusEl.style.display = "block";
            }
            
            const uploadId = `pub_file_${idx}_${Date.now()}`;
            state.activeUploads.add(uploadId);
            updateDrawerButtonsState();
            
            try {
                const taskTitle = document.getElementById("task-title").value || "PR_Coverage";
                const client = state.activeClient || "General";
                const downloadURL = await uploadImageToStorage(file, client, taskTitle, (progress) => {
                    if (percentEl) percentEl.textContent = `${Math.round(progress)}%`;
                    if (barEl) barEl.style.width = `${progress}%`;
                });
                
                state.currentTaskPublications[idx].image = downloadURL;
                if (statusEl) statusEl.style.display = "none";
                renderDrawerPublications();
            } catch (err) {
                console.error("Publication image upload failed:", err);
                alert("Upload failed: " + err.message);
                if (statusEl) statusEl.style.display = "none";
            } finally {
                state.activeUploads.delete(uploadId);
                updateDrawerButtonsState();
            }
        });
    });


}

function renderDrawerSpokespersons() {
    const container = document.getElementById("pr-spokespersons-container");
    if (!container) return;
    container.innerHTML = "";

    const list = state.currentTaskSpokespersons || [];
    if (list.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 12px; color: var(--text-muted); font-size: 12px; background: rgba(255, 255, 255, 0.02); border: 1px dashed var(--border-color); border-radius: 8px;">No spokespersons added yet. Click "Add Spokesperson".</div>`;
        return;
    }

    list.forEach((sp, idx) => {
        const row = document.createElement("div");
        row.className = "pr-spokesperson-row";
        row.style.cssText = "display: flex; gap: 10px; align-items: center; width: 100%; margin-bottom: 0;";
        
        row.innerHTML = `
            <input type="text" class="spokesperson-name-input" data-index="${idx}" value="${sp.name || ''}" placeholder="e.g. CMD / Director Projects" style="flex: 1; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
            <button type="button" class="btn-remove-spokesperson btn btn-danger-sm" data-index="${idx}" style="padding: 6px 10px; height: 36px; border-radius: 8px; font-size: 12px; box-sizing: border-box; display: flex; align-items: center; justify-content: center;" title="Remove Spokesperson">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        container.appendChild(row);
    });

    // Wire up events for inputs and buttons inside the newly rendered rows
    container.querySelectorAll(".spokesperson-name-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskSpokespersons[idx].name = e.target.value;
        });
    });

    container.querySelectorAll(".btn-remove-spokesperson").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = parseInt(btn.getAttribute("data-index"));
            state.currentTaskSpokespersons.splice(idx, 1);
            renderDrawerSpokespersons();
        });
    });
}

function renderDrawerReferenceLinks() {
    const container = document.getElementById("ref-links-container");
    if (!container) return;
    container.innerHTML = "";

    const list = state.currentTaskReferenceLinks || [];

    if (list.length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 10px; color: var(--text-muted); font-size: 12px; background: rgba(255,255,255,0.02); border: 1px dashed var(--border-color); border-radius: 8px;">No reference links added yet. Click "+ Add Link" to attach URLs.</div>`;
        return;
    }

    list.forEach((link, idx) => {
        const row = document.createElement("div");
        row.style.cssText = "display: flex; gap: 8px; align-items: center; width: 100%;";
        row.innerHTML = `
            <input type="text" class="ref-link-label-input" data-index="${idx}" value="${link.label || ''}" placeholder="Label (e.g. Presentation, Brief...)" style="flex: 1; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
            <input type="url" class="ref-link-url-input" data-index="${idx}" value="${link.url || ''}" placeholder="https://..." style="flex: 2; font-size: 12px; padding: 8px 10px; height: 36px; box-sizing: border-box; background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 8px;">
            <button type="button" class="btn-remove-ref-link" data-index="${idx}" style="background: none; border: none; color: var(--accent-red); cursor: pointer; font-size: 13px; padding: 4px 8px; flex-shrink: 0;" title="Remove Link">
                <i class="fa-solid fa-trash"></i>
            </button>
        `;
        container.appendChild(row);
    });

    container.querySelectorAll(".ref-link-label-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskReferenceLinks[idx].label = e.target.value;
        });
    });

    container.querySelectorAll(".ref-link-url-input").forEach(input => {
        input.addEventListener("input", (e) => {
            const idx = parseInt(e.target.getAttribute("data-index"));
            state.currentTaskReferenceLinks[idx].url = e.target.value;
        });
    });

    container.querySelectorAll(".btn-remove-ref-link").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-index"));
            state.currentTaskReferenceLinks.splice(idx, 1);
            renderDrawerReferenceLinks();
        });
    });
}


function getPlatformIcon(subType) {
    const platforms = {
        'LinkedIn':    { icon: 'fa-brands fa-linkedin',   color: '#0077b5', label: 'LinkedIn' },
        'X (Twitter)': { icon: 'fa-brands fa-x-twitter',  color: '#14171a', label: 'X' },
        'Instagram':   { icon: 'fa-brands fa-instagram',  color: '#e1306c', label: 'Instagram' },
        'Facebook':    { icon: 'fa-brands fa-facebook',   color: '#1877f2', label: 'Facebook' },
        'YouTube':     { icon: 'fa-brands fa-youtube',    color: '#ff0000', label: 'YouTube' },
        'WhatsApp':    { icon: 'fa-brands fa-whatsapp',   color: '#25d366', label: 'WhatsApp' },
    };
    return platforms[subType] || { icon: 'fa-solid fa-share-nodes', color: '#3b82f6', label: subType || 'Social Media' };
}

// ====================================================
// CRUD & FORM SUBMISSION LOGIC
// ====================================================

// Helper to show/hide WIP comments fields in task form
function toggleWipCommentFields(status) {
    const group = document.getElementById("wip-comments-group");
    if (!group) return;
    if (status === "WIP" || status === "Sent for internal approval" || status === "On hold" || status === "Sent to journalist") {
        group.classList.remove("hidden");
    } else {
        group.classList.add("hidden");
    }
}

// Helper to calculate and update CPL/CPC dynamically
function updateCplCpcCalculation() {
    const budgetInput = document.getElementById("task-budget");
    const conversionsInput = document.getElementById("task-conversions");
    const cplCpcInput = document.getElementById("task-cpl-cpc");
    
    if (budgetInput && conversionsInput && cplCpcInput) {
        const budgetVal = parseFloat(budgetInput.value) || 0;
        const convVal = parseInt(conversionsInput.value, 10) || 0;
        
        if (convVal > 0) {
            cplCpcInput.value = (budgetVal / convVal).toFixed(2);
        } else {
            cplCpcInput.value = "0.00";
        }
    }
}

// Open Drawer (Create or Edit state)
function openDrawer(taskId = null, prefillData = null) {
    const form = document.getElementById("task-form");
    form.reset();
    document.getElementById("task-id").value = "";
    removeImagePreview();
    state.pendingImageFile = null; // Clear any pending uploaded file object

    // Reset iCode centers checkboxes
    document.querySelectorAll('input[name="icode-center"]').forEach(cb => {
        cb.checked = false;
    });



    // Reset Green Shine campaign type checkboxes
    document.querySelectorAll('input[name="greenshine-campaign-type"]').forEach(cb => {
        cb.checked = false;
    });

    // Reset Digital Campaigns specific fields
    const adCreativeLinkInput = document.getElementById("task-ad-creative-link");
    const targetUrlInput = document.getElementById("task-target-url");
    const campaignBudgetInput = document.getElementById("task-budget");
    const conversionsInput = document.getElementById("task-conversions");
    const cplCpcInput = document.getElementById("task-cpl-cpc");
    if (adCreativeLinkInput) adCreativeLinkInput.value = "";
    if (targetUrlInput) targetUrlInput.value = "";
    if (campaignBudgetInput) campaignBudgetInput.value = "";
    if (conversionsInput) conversionsInput.value = "";
    if (cplCpcInput) cplCpcInput.value = "";
    document.querySelectorAll('input[name="campaign-platform"]').forEach(cb => {
        cb.checked = false;
    });

    // Reset PR deadlines & priority
    const targetCompDateInput = document.getElementById("task-target-completion-date");
    const oppDeadlineInput = document.getElementById("task-opportunity-deadline");
    const prPrioritySelect = document.getElementById("task-priority");
    const completionDateInput = document.getElementById("task-completion-date");
    if (targetCompDateInput) targetCompDateInput.value = "";
    if (oppDeadlineInput) oppDeadlineInput.value = "";
    if (prPrioritySelect) prPrioritySelect.value = "Medium";
    if (completionDateInput) completionDateInput.value = "";

    // Reset WIP comment fields
    const wipWhoInput = document.getElementById("task-wip-who");
    const wipWhyInput = document.getElementById("task-wip-why");
    if (wipWhoInput) wipWhoInput.value = "";
    if (wipWhyInput) wipWhyInput.value = "";

    const overlay = document.getElementById("task-drawer-overlay");
    const title = document.getElementById("drawer-title");
    
    // Default current month/week selection
    document.getElementById("task-month").value = getCurrentMonthStr();
    document.getElementById("task-week").value = getCurrentWeekStr();
    document.getElementById("task-date").value = "";
    
    const statusSelect = document.getElementById("task-status");
    if (statusSelect) {
        if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
            statusSelect.innerHTML = `
                <option value="WIP">🟡 WIP</option>
                <option value="Sent for internal approval">🟡 Sent for internal approval</option>
                <option value="Sent to client">🟡 Sent to client</option>
                <option value="Client Approval Pending">🟡 Client Approval Pending</option>
                <option value="Sent to journalist">🟡 Sent to journalist</option>
                <option value="On hold">🔴 On hold</option>
                <option value="Published/Closed">🟢 Published/Closed</option>
                <option value="Published directly by client">🟢 Published directly by client</option>
                <option value="Missed opportunity">🔴 Missed opportunity</option>
                <option value="Not used by client">🔴 Not used by client</option>
                <option value="Coverage did not appear">🔴 Coverage did not appear</option>
                <option value="Pending coverage">🟡 Pending coverage</option>
            `;
        } else {
            statusSelect.innerHTML = `
                <option value="WIP">WIP</option>
                <option value="Sent for internal approval">Sent for internal approval</option>
                <option value="Sent to client">Sent to client</option>
                <option value="Client Approval Pending">Client Approval Pending</option>
                <option value="Sent to journalist">Sent to journalist</option>
                <option value="On hold">On hold</option>
                <option value="Published/Closed">Published/Closed</option>
                <option value="Not used by client">Not used by client</option>
                <option value="Coverage did not appear">Coverage did not appear</option>
                <option value="Pending coverage">Pending coverage</option>
            `;
        }
    }
    document.getElementById("task-status").value = "WIP";
    
    const taskTypeSelect = document.getElementById("task-type");
    if (isPROnlyClient(state.activeClient)) {
        taskTypeSelect.innerHTML = `
            <option value="PR Update">PR Update (Press Release / Media)</option>
            <option value="Digital Campaigns">Digital Campaigns</option>
        `;
        taskTypeSelect.value = "PR Update";
        togglePRFormFields("PR Update");
    } else if (state.activeClient === "iCode") {
        taskTypeSelect.innerHTML = `
            <option value="Organic">Organic Post</option>
            <option value="Paid">Paid Campaign</option>
        `;
        taskTypeSelect.value = "Organic";
        togglePRFormFields("Social Media");
        document.querySelectorAll('input[name="icode-campaign-type"]').forEach(cb => {
            cb.checked = (cb.value === "Organic");
        });
    } else {
        taskTypeSelect.innerHTML = `
            <option value="Social Media">Social Media Post</option>
            <option value="PR Update">PR Update (Press Release / Media)</option>
            <option value="Creative / Collateral">Creative / Collateral (Print Ads, Newsletters, Collaterals)</option>
            <option value="Digital Campaigns">Digital Campaigns</option>
        `;
        if (state.activeClient === "Legrand" || state.activeClient === "Kompact AI") {
            const creativeDrawerOpt = taskTypeSelect.querySelector('option[value="Creative / Collateral"]');
            if (creativeDrawerOpt) creativeDrawerOpt.remove();
        }
        if (state.activeClient === "BT Group") {
            const prDrawerOpt = taskTypeSelect.querySelector('option[value="PR Update"]');
            if (prDrawerOpt) prDrawerOpt.remove();
        }
        taskTypeSelect.value = "Social Media";
        togglePRFormFields("Social Media");
    }
    toggleWipCommentFields("WIP"); // default status is WIP
    state.currentTaskPublications = [];
    renderDrawerPublications();
    state.currentTaskSpokespersons = [];
    renderDrawerSpokespersons();
    state.currentTaskReferenceLinks = [];
    renderDrawerReferenceLinks();

    if (taskId) {
        title.textContent = "Edit Tracked Item";
        const task = state.tasks.find(t => t.id === taskId);
        if (task) {
            document.getElementById("task-id").value = task.id;
            if (task.client === "iCode") {
                document.getElementById("task-type").value = "Organic"; // Dummy fallback
                togglePRFormFields("Social Media");
                
                // Prefill checkboxes for iCode campaign type
                const campaignTypes = Array.isArray(task.campaignType) 
                    ? task.campaignType 
                    : (task.campaignType ? [task.campaignType] : []);
                document.querySelectorAll('input[name="icode-campaign-type"]').forEach(cb => {
                    cb.checked = campaignTypes.includes(cb.value);
                });
                
                // Prefill checkboxes for iCode centers
                const centers = task.centers || [];
                document.querySelectorAll('input[name="icode-center"]').forEach(cb => {
                    cb.checked = centers.includes(cb.value);
                });
            } else {
                document.getElementById("task-type").value = task.type;
                togglePRFormFields(task.type);
            }

            // Prefill campaign type checkboxes if client is not iCode and task type is Digital Campaigns
            if (task.client !== "iCode" && task.type === "Digital Campaigns") {
                const campaignTypes = Array.isArray(task.campaignType) 
                    ? task.campaignType 
                    : (task.campaignType ? [task.campaignType] : []);
                document.querySelectorAll('input[name="greenshine-campaign-type"]').forEach(cb => {
                    cb.checked = campaignTypes.includes(cb.value);
                });
            }

            // Prefill Digital Campaigns specific fields
            if (task.type === "Digital Campaigns") {
                const adCreativeLinkInput = document.getElementById("task-ad-creative-link");
                const targetUrlInput = document.getElementById("task-target-url");
                const campaignBudgetInput = document.getElementById("task-budget");
                const conversionsInput = document.getElementById("task-conversions");
                
                if (adCreativeLinkInput) adCreativeLinkInput.value = task.adCreativeLink || "";
                if (targetUrlInput) targetUrlInput.value = task.targetUrl || "";
                if (campaignBudgetInput) campaignBudgetInput.value = task.campaignBudget || "";
                if (conversionsInput) conversionsInput.value = task.leadsConversionsClicks || "";
                
                // Platforms
                const platforms = task.platforms || [];
                document.querySelectorAll('input[name="campaign-platform"]').forEach(cb => {
                    cb.checked = platforms.includes(cb.value);
                });
                
                // Recalculate CPL/CPC
                updateCplCpcCalculation();
            }
            
            let currentSubType = task.subType || "";
            if (currentSubType === "Magazine Ad") currentSubType = "Print Ad";
            document.getElementById("task-sub-type").value = currentSubType;
            document.getElementById("task-title").value = task.title || "";
            document.getElementById("task-status").value = task.status || "WIP";
            document.getElementById("task-owner").value = task.owner || "Unassigned";
            document.getElementById("task-month").value = task.month || "";
            document.getElementById("task-week").value = task.week || "Week 1";
            document.getElementById("task-date").value = task.date || "";
            document.getElementById("task-canva-link").value = task.canvaLink || "";
            document.getElementById("task-live-link").value = task.liveLink || "";
            document.getElementById("task-remarks").value = task.remarks || "";

            // Load reference links
            state.currentTaskReferenceLinks = (task.referenceLinks && task.referenceLinks.length > 0)
                ? JSON.parse(JSON.stringify(task.referenceLinks))
                : [];
            renderDrawerReferenceLinks();
            
            if (wipWhoInput) wipWhoInput.value = task.wipWho || "";
            if (wipWhyInput) wipWhyInput.value = task.wipWhy || "";
            toggleWipCommentFields(task.status || "WIP");
            
            if (task.type === "PR Update") {
                document.getElementById("task-spokesperson").value = task.spokesperson || "";
                document.getElementById("task-publication").value = task.publication || "";
                
                // Prefill PR deadlines & priority
                const completionDateInput = document.getElementById("task-completion-date");
                if (targetCompDateInput) targetCompDateInput.value = task.targetCompletionDate || "";
                if (oppDeadlineInput) oppDeadlineInput.value = task.opportunityDeadline || "";
                if (prPrioritySelect) prPrioritySelect.value = task.priority || "Medium";
                if (completionDateInput) completionDateInput.value = task.completionDate || "";

                // Prefill checkboxes for PR campaign type (Organic / Paid)
                const prCampaignTypes = Array.isArray(task.campaignType) 
                    ? task.campaignType 
                    : (task.campaignType ? [task.campaignType] : []);
                document.querySelectorAll('input[name="pr-campaign-type"]').forEach(cb => {
                    cb.checked = prCampaignTypes.includes(cb.value);
                });

                let publicationsList = [];
                if (task.publicationsList && task.publicationsList.length > 0) {
                    publicationsList = JSON.parse(JSON.stringify(task.publicationsList));
                } else if (task.publication || task.liveLink || task.image) {
                    publicationsList = [{
                        id: generateUUID(),
                        name: task.publication || "",
                        link: task.liveLink || "",
                        image: task.image || "",
                        date: task.date || ""
                    }];
                }
                state.currentTaskPublications = publicationsList;
                renderDrawerPublications();

                let spokespersonsList = [];
                if (task.spokespersonsList && task.spokespersonsList.length > 0) {
                    spokespersonsList = JSON.parse(JSON.stringify(task.spokespersonsList));
                } else if (task.spokesperson) {
                    spokespersonsList = task.spokesperson.split(",").map(name => name.trim()).filter(Boolean).map(name => ({
                        id: generateUUID(),
                        name: name
                    }));
                }
                state.currentTaskSpokespersons = spokespersonsList;
                renderDrawerSpokespersons();
            }

            // Image clipping preview if it exists
            if (task.image) {
                showImagePreview(task.image);
            }
        }
    } else if (prefillData) {
        title.textContent = "Add Strategy Item to Tracker";
        document.getElementById("task-type").value = prefillData.type;
        togglePRFormFields(prefillData.type);
        
        if (prefillData.subType) {
            let pfSubType = prefillData.subType;
            if (pfSubType === "Magazine Ad") pfSubType = "Print Ad";
            document.getElementById("task-sub-type").value = pfSubType;
        }
        if (prefillData.title) document.getElementById("task-title").value = prefillData.title;
        if (prefillData.remarks) document.getElementById("task-remarks").value = prefillData.remarks;
        if (prefillData.status) {
            document.getElementById("task-status").value = prefillData.status;
            toggleWipCommentFields(prefillData.status);
        }
        if (prefillData.owner) document.getElementById("task-owner").value = prefillData.owner;
        if (prefillData.month) document.getElementById("task-month").value = prefillData.month;
        if (prefillData.week) document.getElementById("task-week").value = prefillData.week;
        if (prefillData.date) document.getElementById("task-date").value = prefillData.date;
    } else {
        title.textContent = "Add Creative Asset or PR Activity";
    }

    const isReadOnly = (getUserClientPermission(state.currentUserEmail, state.activeClient) === "ReadOnly");
    
    // Hide/show save button
    const saveTaskBtn = document.getElementById("save-task-btn");
    if (saveTaskBtn) {
        saveTaskBtn.style.display = isReadOnly ? "none" : "";
    }

    // Set drawer title for read-only view
    if (isReadOnly && taskId) {
        title.textContent = "View Task Details (Read-Only)";
    }

    // Enable/Disable form elements
    const formElements = form.elements;
    for (let i = 0; i < formElements.length; i++) {
        if (formElements[i].id !== "cancel-drawer-btn" && formElements[i].id !== "close-drawer-btn") {
            if (isReadOnly) {
                formElements[i].setAttribute("disabled", "true");
            } else {
                formElements[i].removeAttribute("disabled");
            }
        }
    }

    // Defer the animation trigger so the browser finishes JS setup before starting
    // the CSS slide-in — this eliminates the stutter on open
    requestAnimationFrame(() => overlay.classList.add("active"));
}

// Close Drawer
function closeDrawer() {
    document.getElementById("task-drawer-overlay").classList.remove("active");
    const drawer = document.querySelector("#task-drawer-overlay .task-drawer");
    if (drawer) drawer.classList.remove("expanded");
}

// Compress and scale uploaded images to a standard size for optimization
function compressImage(file, maxWidth, maxHeight, quality, callback) {
    const reader = new FileReader();
    reader.onload = function(event) {
        const img = new Image();
        img.onload = function() {
            let width = img.width;
            let height = img.height;
            
            if (width > height) {
                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }
            } else {
                if (height > maxHeight) {
                    width = Math.round((width * maxHeight) / height);
                    height = maxHeight;
                }
            }
            
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
            callback(compressedBase64);
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

// Helper to convert base64 data URL back to a binary Blob for Cloud Storage
function dataURLtoBlob(dataurl) {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

// Compress and upload a file directly to Firebase Cloud Storage, then return its public download URL
function uploadImageToStorage(fileObject, client = "General", taskTitle = "", onProgressCallback = null) {
    return new Promise((resolve, reject) => {
        // Compress the image to max 800x800 resolution at 0.7 quality (crisp but small size)
        compressImage(fileObject, 800, 800, 0.7, function(compressedBase64) {
            try {
                const compressedBlob = dataURLtoBlob(compressedBase64);
                
                // Sanitize the task title for filename
                const cleanTitle = (taskTitle || "unnamed_task")
                    .trim()
                    .replace(/[^a-zA-Z0-9\s-_]/g, '') // remove special characters
                    .replace(/\s+/g, '_');             // replace spaces with underscores
                
                let clientFolder = (client || "General").trim();
                if (clientFolder === "Greenshine Solar") {
                    clientFolder = "Green Shine Solar";
                }
                const uniqueFilename = `${cleanTitle}_${Date.now()}.jpg`;
                
                const storageRef = firebase.storage().ref().child(`task_images/${clientFolder}/${uniqueFilename}`);
                const uploadTask = storageRef.put(compressedBlob);
                
                uploadTask.on('state_changed', 
                    (snapshot) => {
                        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                        if (onProgressCallback) {
                            onProgressCallback(progress);
                        }
                    }, 
                    (error) => {
                        reject(error);
                    }, 
                    async () => {
                        try {
                            const downloadURL = await uploadTask.snapshot.ref.getDownloadURL();
                            resolve(downloadURL);
                        } catch (err) {
                            reject(err);
                        }
                    }
                );
            } catch (err) {
                reject(err);
            }
        });
    });
}

// Delete an image file from Firebase Storage using its download URL
async function deleteImageFromStorage(imageUrl) {
    if (!imageUrl || !imageUrl.startsWith("https://firebasestorage.googleapis.com")) {
        return;
    }
    try {
        const storageRef = firebase.storage().refFromURL(imageUrl);
        await storageRef.delete();
        console.log("Successfully deleted associated image from Cloud Storage.");
    } catch (err) {
        console.error("Failed to delete image from Cloud Storage:", err);
    }
}

// Perform Firebase Storage uploading in the background
async function uploadImageInBackground(fileObject, taskId) {
    try {
        console.log(`Starting background upload for task ${taskId}...`);
        
        // Find task to get client and title info for folder grouping and file naming
        const task = state.tasks.find(t => t.id === taskId);
        const client = task ? task.client : state.activeClient;
        const title = task ? task.title : "";
        
        const downloadURL = await uploadImageToStorage(fileObject, client, title);
        
        // Refind task and replace its temporary local URL with the public storage URL
        const freshTask = state.tasks.find(t => t.id === taskId);
        if (freshTask) {
            freshTask.image = downloadURL;
            await saveData(freshTask);
            renderTracker();
            console.log(`Background upload succeeded for task: ${freshTask.title}`);
        }
    } catch (err) {
        console.error(`Background upload failed for task ${taskId}:`, err);
        const task = state.tasks.find(t => t.id === taskId);
        if (task && task.image && task.image.startsWith("blob:")) {
            task.image = "";
            renderTracker();
        }
    }
}

// Helper to update drawer buttons based on active uploads
function updateDrawerButtonsState() {
    const saveBtn = document.getElementById("save-task-btn");
    const cancelBtn = document.getElementById("cancel-drawer-btn");
    const closeBtn = document.getElementById("close-drawer-btn");
    const isReadOnly = (getUserClientPermission(state.currentUserEmail, state.activeClient) === "ReadOnly");
    
    if (state.activeUploads && state.activeUploads.size > 0) {
        if (saveBtn) {
            saveBtn.setAttribute("disabled", "disabled");
            saveBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Uploading...`;
        }
        if (cancelBtn) cancelBtn.setAttribute("disabled", "disabled");
        if (closeBtn) closeBtn.setAttribute("disabled", "disabled");
    } else {
        if (saveBtn) {
            saveBtn.removeAttribute("disabled");
            saveBtn.innerHTML = `Save Changes`;
            if (isReadOnly) saveBtn.style.display = "none";
        }
        if (cancelBtn) cancelBtn.removeAttribute("disabled");
        if (closeBtn) closeBtn.removeAttribute("disabled");
    }
}

// Convert Uploaded Image File to Firebase Storage and preview it
async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file) {
        // Create an Object URL for instantaneous local preview
        const localURL = URL.createObjectURL(file);
        showImagePreview(localURL);
        
        // Show progress overlay
        const progressOverlay = document.getElementById("main-image-progress-overlay");
        const progressPercent = document.getElementById("main-image-progress-percent");
        if (progressOverlay) progressOverlay.classList.remove("hidden");
        if (progressPercent) progressPercent.textContent = "0%";
        
        // Track in activeUploads
        const uploadId = `main_image_${Date.now()}`;
        state.activeUploads.add(uploadId);
        updateDrawerButtonsState();
        
        try {
            const taskTitle = document.getElementById("task-title").value || "Creative_Asset";
            const client = state.activeClient || "General";
            
            const downloadURL = await uploadImageToStorage(file, client, taskTitle, (progress) => {
                if (progressPercent) {
                    progressPercent.textContent = `${Math.round(progress)}%`;
                }
            });
            
            // Set final download URL into preview image
            const previewBox = document.getElementById("task-image-preview");
            const previewImg = previewBox.querySelector("img");
            if (previewImg) previewImg.src = downloadURL;
            
            // Store it in text input as well (in case they want to copy/see it)
            const imgUrlInput = document.getElementById("task-image-url");
            if (imgUrlInput) imgUrlInput.value = downloadURL;
            
        } catch (err) {
            console.error("Main image upload failed:", err);
            alert("Image upload failed: " + err.message);
            removeImagePreview();
        } finally {
            state.activeUploads.delete(uploadId);
            if (progressOverlay) progressOverlay.classList.add("hidden");
            updateDrawerButtonsState();
        }
    }
}

// Convert Uploaded Image File to Cloud Storage (from Report Preview) in background
function handleReportClippingUpload(e) {
    const file = e.target.files[0];
    if (file && state.currentUploadTaskId) {
        const taskId = state.currentUploadTaskId;
        const task = state.tasks.find(t => t.id === taskId);
        if (task) {
            // Delete old image from Storage if it exists
            const oldImage = task.image;
            if (oldImage) {
                deleteImageFromStorage(oldImage);
            }
            
            // Generate a local object URL for instant preview
            const localURL = URL.createObjectURL(file);
            task.image = localURL;
            saveData(task);
            generateReport(); // Reload report preview instantly!
            
            // Upload in the background
            uploadImageInBackground(file, taskId);
        }
        e.target.value = "";
        state.currentUploadTaskId = null;
    }
}

// Show Image Preview block in drawer
function showImagePreview(base64Data) {
    const previewBox = document.getElementById("task-image-preview");
    const previewImg = previewBox.querySelector("img");
    const imgUrlInput = document.getElementById("task-image-url");
    
    previewImg.src = base64Data;
    imgUrlInput.value = ""; // Clear text input if file uploaded
    previewBox.classList.remove("hidden");
}

// Remove Image Preview
function removeImagePreview() {
    const previewBox = document.getElementById("task-image-preview");
    const previewImg = previewBox.querySelector("img");
    const imgFileInput = document.getElementById("task-image-file");
    const imgUrlInput = document.getElementById("task-image-url");
    
    previewImg.src = "";
    imgFileInput.value = "";
    imgUrlInput.value = "";
    previewBox.classList.add("hidden");
}

// Handle Add / Edit form submit
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById("task-id").value;
    const type = document.getElementById("task-type").value;
    const subType = document.getElementById("task-sub-type").value;
    const title = document.getElementById("task-title").value;
    const status = document.getElementById("task-status").value;
    const owner = document.getElementById("task-owner").value || "Unassigned";
    const month = document.getElementById("task-month").value;
    const week = document.getElementById("task-week").value;
    const date = document.getElementById("task-date").value;
    const canvaLink = document.getElementById("task-canva-link").value;
    const liveLink = document.getElementById("task-live-link").value;
    const remarks = document.getElementById("task-remarks").value;
    const impressions = "";
    const engagement = "";
    
    // WIP comment fields
    const wipWho = (status === "WIP" || status === "Sent for internal approval" || status === "On hold" || status === "Sent to journalist") ? (document.getElementById("task-wip-who") ? document.getElementById("task-wip-who").value.trim() : "") : "";
    const wipWhy = (status === "WIP" || status === "Sent for internal approval" || status === "On hold" || status === "Sent to journalist") ? (document.getElementById("task-wip-why") ? document.getElementById("task-wip-why").value.trim() : "") : "";
    
    // Check image source (file upload base64 or custom URL)
    let image = "";
    const previewBox = document.getElementById("task-image-preview");
    const previewImg = previewBox.querySelector("img");
    const imageUrl = document.getElementById("task-image-url").value;
    
    if (previewImg.src && !previewBox.classList.contains("hidden")) {
        image = previewImg.src;
    } else if (imageUrl) {
        image = imageUrl;
    }

    let taskClient = state.activeClient;
    if (id) {
        const existingTask = state.tasks.find(t => t.id === id);
        if (existingTask && existingTask.client) {
            taskClient = existingTask.client;
        }
    }

    if (getUserClientPermission(state.currentUserEmail, taskClient) === "ReadOnly") {
        alert(`Access Denied: You have Read-Only permissions for ${taskClient}.`);
        return;
    }

    let finalType = type;
    let campaignType = "";
    let centers = [];
    if (taskClient === "iCode") {
        finalType = "Social Media";
        const selectedCampaignTypes = Array.from(document.querySelectorAll('input[name="icode-campaign-type"]:checked')).map(cb => cb.value);
        if (selectedCampaignTypes.length === 0) {
            alert("Please select at least one Campaign Type (Organic / Paid).");
            return;
        }
        campaignType = selectedCampaignTypes; // Save as array
        centers = Array.from(document.querySelectorAll('input[name="icode-center"]:checked')).map(cb => cb.value);
        if (centers.length === 0) {
            alert("Please select at least one iCode center.");
            return;
        }
    } else if (taskClient !== "iCode" && type === "Digital Campaigns") {
        const selectedCampaignTypes = Array.from(document.querySelectorAll('input[name="greenshine-campaign-type"]:checked')).map(cb => cb.value);
        if (selectedCampaignTypes.length === 0) {
            alert("Please select at least one Campaign Type (Organic / Paid).");
            return;
        }
        campaignType = selectedCampaignTypes; // Save as array
    }

    let platforms = [];
    let adCreativeLink = "";
    let targetUrl = "";
    let campaignBudget = "";
    let leadsConversionsClicks = "";

    if (type === "Digital Campaigns") {
        platforms = Array.from(document.querySelectorAll('input[name="campaign-platform"]:checked')).map(cb => cb.value);
        if (platforms.length === 0) {
            alert("Please select at least one platform.");
            return;
        }
        adCreativeLink = document.getElementById("task-ad-creative-link") ? document.getElementById("task-ad-creative-link").value : "";
        targetUrl = document.getElementById("task-target-url") ? document.getElementById("task-target-url").value : "";
        campaignBudget = document.getElementById("task-budget") ? document.getElementById("task-budget").value : "";
        leadsConversionsClicks = document.getElementById("task-conversions") ? document.getElementById("task-conversions").value : "";
    }

    let dbClient = taskClient;
    if (dbClient === "Greenshine Solar") {
        dbClient = "Green Shine Solar";
    }

    const taskData = {
        client: dbClient,
        type: finalType,
        campaignType: campaignType,
        centers: centers,
        subType,
        title,
        status,
        owner,
        month,
        week,
        date,
        canvaLink: type === "Digital Campaigns" ? adCreativeLink : canvaLink,
        liveLink: type === "Digital Campaigns" ? targetUrl : liveLink,
        adCreativeLink: type === "Digital Campaigns" ? adCreativeLink : "",
        targetUrl: type === "Digital Campaigns" ? targetUrl : "",
        platforms: type === "Digital Campaigns" ? platforms : [],
        campaignBudget: type === "Digital Campaigns" ? campaignBudget : "",
        leadsConversionsClicks: type === "Digital Campaigns" ? leadsConversionsClicks : "",
        remarks,
        impressions,
        engagement,
        image,
        wipWho,
        wipWhy,
        referenceLinks: (state.currentTaskReferenceLinks || [])
            .filter(l => l.url && l.url.trim() !== "")
            .map(l => ({ id: l.id || generateUUID(), label: l.label || "", url: l.url || "" }))
    };

    if (type === "PR Update") {
        const selectedPRCampaignTypes = Array.from(document.querySelectorAll('input[name="pr-campaign-type"]:checked')).map(cb => cb.value);
        taskData.campaignType = selectedPRCampaignTypes;

        const targetCompDateVal = document.getElementById("task-target-completion-date") ? document.getElementById("task-target-completion-date").value : "";
        const oppDeadlineVal = document.getElementById("task-opportunity-deadline") ? document.getElementById("task-opportunity-deadline").value : "";
        const priorityVal = document.getElementById("task-priority") ? document.getElementById("task-priority").value : "Medium";
        const completionDateVal = document.getElementById("task-completion-date") ? document.getElementById("task-completion-date").value : "";
        
        taskData.targetCompletionDate = targetCompDateVal;
        taskData.opportunityDeadline = oppDeadlineVal;
        taskData.priority = priorityVal;
        taskData.completionDate = completionDateVal;

        taskData.spokespersonsList = (state.currentTaskSpokespersons || []).map(sp => ({
            id: sp.id || generateUUID(),
            name: sp.name || ""
        })).filter(sp => sp.name.trim() !== "");
        taskData.spokesperson = taskData.spokespersonsList.map(sp => sp.name).join(", ");
        
        taskData.publicationsList = (state.currentTaskPublications || []).map(p => ({
            id: p.id || generateUUID(),
            name: p.name || "",
            headline: p.headline || "",
            link: p.link || "",
            image: p.image || "",
            date: p.date || "",
            coverageType: p.coverageType || "",
            journalist: p.journalist || "",
            tier: p.tier || "",
            sentiment: p.sentiment || "",
            syndication: p.syndication || "",
            agencyGenerated: p.agencyGenerated || "",
            keyMessages: p.keyMessages || ""
        }));
        taskData.publication = taskData.publicationsList.map(p => p.name).filter(Boolean).join(", ");
        taskData.liveLink = taskData.publicationsList.length > 0 ? taskData.publicationsList[0].link : "";
        taskData.image = taskData.publicationsList.length > 0 ? taskData.publicationsList[0].image : "";
        taskData.date = taskData.publicationsList.length > 0 ? (taskData.publicationsList[0].date || "") : "";
        taskData.week = taskData.date ? getWeekFromDateStr(taskData.date) : (week || "Week 1");
    } else {
        taskData.spokesperson = "";
        taskData.publication = "";
        taskData.spokespersonsList = [];
        taskData.publicationsList = [];
        taskData.targetCompletionDate = "";
        taskData.opportunityDeadline = "";
        taskData.priority = "";
    }

    if (id) {
        // Edit Mode
        const index = state.tasks.findIndex(t => t.id === id);
        if (index !== -1) {
            // Delete old image from Storage if it was replaced/removed
            const oldImage = state.tasks[index].image;
            if (oldImage && oldImage !== taskData.image) {
                deleteImageFromStorage(oldImage);
            }
            const carryResult = await updateCarryForwardTaskMonth(taskData, state.filters.month);
            if (carryResult === "cancel") {
                return;
            }
            state.tasks[index] = { ...state.tasks[index], ...taskData };
            logActivity("edited", `Task: "${taskData.title}" (${taskData.client})`, taskData.client);
        }
    } else {
        // Create Mode
        taskData.id = generateUUID();
        taskData.createdAt = Date.now();
        state.tasks.unshift(taskData);
        logActivity("created", `Task: "${taskData.title}" (${taskData.client})`, taskData.client);
    }

    saveData(id || taskData.id);
    closeDrawer();
    populateOwnerFilter();
    populateMonthDropdowns();
    updateDashboard();
    renderTracker();
}

// Generate simple client-side UUID
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Delete item
async function deleteTask(id) {
    const taskToDelete = state.tasks.find(t => t.id === id);
    const client = taskToDelete ? taskToDelete.client : state.activeClient;
    if (getUserClientPermission(state.currentUserEmail, client) === "ReadOnly") {
        alert(`Access Denied: You have Read-Only permissions for ${client}.`);
        return;
    }
    if (confirm("Are you sure you want to delete this item?")) {
        if (taskToDelete) {
            if (taskToDelete.image) {
                // Delete image from Cloud Storage in background
                deleteImageFromStorage(taskToDelete.image);
            }
            if (taskToDelete.publicationsList && taskToDelete.publicationsList.length > 0) {
                taskToDelete.publicationsList.forEach(pub => {
                    // Only delete if it's not the same URL as the main image (to prevent duplicate delete attempts)
                    if (pub.image && pub.image !== taskToDelete.image) {
                        deleteImageFromStorage(pub.image);
                    }
                });
            }
            logActivity("deleted", `Task: "${taskToDelete.title}" (${taskToDelete.client})`, taskToDelete.client);
            
            // Delete from Firestore
            setSyncStatus('saving');
            state.localWrites.add(id);
            try {
                // Sync deletion to Google Sheet in background
                syncToGoogleSheet('delete', taskToDelete);
                
                await db.collection('rvnl_tracker').doc('tasks_store').collection('items').doc(id).delete();
                setSyncStatus('synced');
            } catch (err) {
                console.error("Firestore delete error:", err);
                setSyncStatus('offline');
            }
        }
        state.tasks = state.tasks.filter(t => t.id !== id);
        localStorage.setItem('rvnl_tracker_data', JSON.stringify(state.tasks));
        populateOwnerFilter();
        populateMonthDropdowns();
        updateDashboard();
        renderTracker();
    }
}

// Duplicate item
async function duplicateTask(id) {
    const task = state.tasks.find(t => t.id === id);
    if (task) {
        const client = task.client || state.activeClient;
        if (getUserClientPermission(state.currentUserEmail, client) === "ReadOnly") {
            alert(`Access Denied: You have Read-Only permissions for ${client}.`);
            return;
        }
        const copy = { 
            ...task, 
            id: generateUUID(), 
            title: `${task.title} (Copy)`,
            centers: task.centers ? [...task.centers] : [],
            createdAt: Date.now()
        };
        state.tasks.unshift(copy);
        await saveData(copy);
        populateMonthDropdowns();
        updateDashboard();
        renderTracker();
    }
}

// ====================================================
// DASHBOARD VIEW RENDERING & GRAPH ENGINE
// ====================================================

function updateDashboard() {
    const selectedMonth = state.dashboardMonth || getCurrentMonthStr();
    const clientTasks = state.tasks.filter(t => (t.client || "RVNL") === state.activeClient && isTaskActiveInMonth(t, selectedMonth));
    const isPROnly = isPROnlyClient(state.activeClient);
    
    // Dynamically adjust headers and descriptions for PR Only client dashboard
    const totalCardH3 = document.querySelector("#stat-card-total h3");
    const totalCardDesc = document.querySelector("#stat-card-total .stat-desc");
    const smCardH3 = document.querySelector("#stat-card-linkedin h3");
    const smCardDesc = document.querySelector("#stat-card-linkedin .stat-desc");
    const prCardH3 = document.querySelector("#stat-card-pr h3");
    const prCardDesc = document.querySelector("#stat-card-pr .stat-desc");
    const wipCardH3 = document.querySelector("#stat-card-wip h3");
    const wipCardDesc = document.querySelector("#stat-card-wip .stat-desc");

    if (isPROnly) {
        if (totalCardH3) totalCardH3.textContent = "Total PR Tasks";
        if (totalCardDesc) totalCardDesc.textContent = "Ongoing & completed PR runs";
        if (smCardH3) smCardH3.textContent = "Total Coverages";
        if (smCardDesc) smCardDesc.textContent = "Publications secured";
        if (prCardH3) prCardH3.textContent = "Overdue Tasks";
        if (prCardDesc) prCardDesc.textContent = "PR targets past completion date";
        if (wipCardH3) wipCardH3.textContent = "In Progress";
        if (wipCardDesc) wipCardDesc.textContent = "Under draft or review";
        
        // Calculate PR-only metrics
        const totalVal = clientTasks.length;
        const coveragesVal = getPRPublicationsCount(clientTasks);
        const overdueVal = clientTasks.filter(t => t.type === "PR Update" && getPRDeadlineStatus(t)?.status === "overdue").length;
        const wipVal = clientTasks.filter(t => ['WIP', 'Sent for internal approval', 'Sent to client', 'Sent to journalist', 'On hold', 'Client Approval Pending'].includes(t.status)).length;
        
        document.getElementById("stat-total-creatives").textContent = totalVal;
        document.getElementById("stat-total-linkedin").textContent = coveragesVal;
        document.getElementById("stat-total-pr").textContent = overdueVal;
        document.getElementById("stat-total-wip").textContent = wipVal;
    } else {
        if (totalCardH3) totalCardH3.textContent = "Total Creatives";
        if (totalCardDesc) totalCardDesc.textContent = "Ongoing & completed";
        if (smCardH3) smCardH3.textContent = "Social Outputs";
        if (smCardDesc) smCardDesc.textContent = "Published on LinkedIn/X";
        if (prCardH3) {
            prCardH3.textContent = (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin" || state.activeClient === "Greenshine Solar") ? "PR Activities" : "PR Coverages";
        }
        if (prCardDesc) {
            prCardDesc.textContent = (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin" || state.activeClient === "Greenshine Solar") ? "PR activities tracked" : "Media coverages secured";
        }
        if (wipCardH3) wipCardH3.textContent = "Work in Progress";
        if (wipCardDesc) wipCardDesc.textContent = "Currently active/review";
        
        const totalVal = clientTasks.length;
        const linkedinVal = clientTasks.filter(t => t.type === 'Social Media' && t.status === 'Published/Closed').length;
        const prVal = (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin" || state.activeClient === "Greenshine Solar")
            ? clientTasks.filter(t => t.type === 'PR Update').length
            : getPRPublicationsCount(clientTasks);
        const wipVal = clientTasks.filter(t => ['WIP', 'Sent for internal approval', 'Sent to client', 'Sent to journalist', 'On hold', 'Client Approval Pending'].includes(t.status)).length;

        document.getElementById("stat-total-creatives").textContent = totalVal;
        document.getElementById("stat-total-linkedin").textContent = linkedinVal;
        document.getElementById("stat-total-pr").textContent = prVal;
        document.getElementById("stat-total-wip").textContent = wipVal;
    }

    // Dynamically adjust stats grid columns if active client is iCode or BT Group (no PR coverage)
    const prCard = document.getElementById("stat-card-pr");
    const statsGrid = document.querySelector(".stats-grid");
    if (state.activeClient === "iCode" || state.activeClient === "BT Group") {
        if (prCard) prCard.style.display = "none";
        if (statsGrid) statsGrid.style.gridTemplateColumns = "repeat(3, 1fr)";
    } else {
        if (prCard) prCard.style.display = "";
        if (statsGrid) statsGrid.style.gridTemplateColumns = "repeat(4, 1fr)";
    }

    // 2. Render Charts
    renderTrendChart();
    renderShareChart();

    // 3. Render Dashboard Lists
    renderDashboardLists();
}

function renderTrendChart() {
    const ctx = document.getElementById('outputTrendChart').getContext('2d');
    
    // Dynamically calculate the previous, current, and next months centering around the selected month
    const selectedMonth = state.dashboardMonth || getCurrentMonthStr();
    const parts = selectedMonth.split(" ");
    const monthName = parts[0];
    const year = parseInt(parts[1], 10) || new Date().getFullYear();
    
    const monthsMap = {
        "January": 0, "February": 1, "March": 2, "April": 3, "May": 4, "June": 5,
        "July": 6, "August": 7, "September": 8, "October": 9, "November": 10, "December": 11
    };
    const monthNum = monthsMap[monthName] !== undefined ? monthsMap[monthName] : new Date().getMonth();
    
    const prevDate = new Date(year, monthNum - 1, 1);
    const nextDate = new Date(year, monthNum + 1, 1);
    const currDate = new Date(year, monthNum, 1);
    
    const formatOptions = { month: 'long', year: 'numeric' };
    const months = [
        prevDate.toLocaleDateString('en-US', formatOptions),
        currDate.toLocaleDateString('en-US', formatOptions),
        nextDate.toLocaleDateString('en-US', formatOptions)
    ];

    const smData = [];
    const prData = [];
    const creativeData = [];
    const dcData = [];

    const clientTasks = state.tasks.filter(t => (t.client || "RVNL") === state.activeClient);
    months.forEach(m => {
        smData.push(clientTasks.filter(t => t.month === m && t.type === 'Social Media' && t.status === 'Published/Closed').length);
        prData.push(getPRPublicationsCount(clientTasks.filter(t => t.month === m)));
        creativeData.push(clientTasks.filter(t => t.month === m && t.type === 'Creative / Collateral' && t.status === 'Published/Closed').length);
        dcData.push(clientTasks.filter(t => t.month === m && t.type === 'Digital Campaigns' && t.status === 'Published/Closed').length);
    });

    // Destroy existing chart if any
    if (state.charts.trend) state.charts.trend.destroy();

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const labelColor = isDark ? "rgba(249, 245, 248, 0.72)" : "#3a3446";
    const gridColor = isDark ? "rgba(255,255,255,0.06)" : "rgba(24,16,36,0.07)";

    const makeBarGradient = (topColor, bottomColor) => {
        const g = ctx.createLinearGradient(0, 0, 0, 260);
        g.addColorStop(0, topColor);
        g.addColorStop(1, bottomColor);
        return g;
    };

    const magentaGrad = makeBarGradient('#e60099', '#ff6a1a');
    const violetGrad = makeBarGradient('#9333ea', '#7b1fa2');
    const emeraldGrad = makeBarGradient('#10b981', '#059669');
    const amberGrad = makeBarGradient('#ffaa2b', '#ff6a1a');

    let datasets = [];
    if (isPROnlyClient(state.activeClient)) {
        const tasksCountData = [];
        const coveragesCountData = [];
        const dcData = [];
        months.forEach(m => {
            tasksCountData.push(clientTasks.filter(t => t.month === m && t.type === 'PR Update').length);
            coveragesCountData.push(getPRPublicationsCount(clientTasks.filter(t => t.month === m)));
            dcData.push(clientTasks.filter(t => t.month === m && t.type === 'Digital Campaigns').length);
        });
        datasets = [
            {
                label: 'PR Tasks',
                data: tasksCountData,
                backgroundColor: violetGrad,
                borderRadius: 3
            },
            {
                label: 'Coverages Secured',
                data: coveragesCountData,
                backgroundColor: magentaGrad,
                borderRadius: 3
            },
            {
                label: 'Digital Campaigns',
                data: dcData,
                backgroundColor: amberGrad,
                borderRadius: 3
            }
        ];
    } else if (state.activeClient === "iCode") {
        const organicData = [];
        const paidData = [];
        months.forEach(m => {
            organicData.push(clientTasks.filter(t => t.month === m && (Array.isArray(t.campaignType) ? t.campaignType.includes('Organic') : t.campaignType === 'Organic') && t.status === 'Published/Closed').length);
            paidData.push(clientTasks.filter(t => t.month === m && (Array.isArray(t.campaignType) ? t.campaignType.includes('Paid') : t.campaignType === 'Paid') && t.status === 'Published/Closed').length);
        });
        datasets = [
            {
                label: 'Organic Campaigns',
                data: organicData,
                backgroundColor: emeraldGrad,
                borderRadius: 3
            },
            {
                label: 'Paid Campaigns',
                data: paidData,
                backgroundColor: magentaGrad,
                borderRadius: 3
            }
        ];
    } else {
        datasets = [
            {
                label: 'Social Media',
                data: smData,
                backgroundColor: emeraldGrad,
                borderRadius: 3
            }
        ];

        if (state.activeClient !== "BT Group") {
            datasets.push({
                label: 'PR Activities',
                data: prData,
                backgroundColor: violetGrad,
                borderRadius: 3
            });
        }

        if (state.activeClient !== "Legrand" && state.activeClient !== "Kompact AI") {
            datasets.push({
                label: 'Creative Collateral',
                data: creativeData,
                backgroundColor: amberGrad,
                borderRadius: 3
            });
        }

        if (state.activeClient !== "iCode") {
            datasets.push({
                label: 'Digital Campaigns',
                data: dcData,
                backgroundColor: magentaGrad,
                borderRadius: 3
            });
        }
    }

    state.charts.trend = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: labelColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 }, usePointStyle: true, pointStyle: 'rect', boxWidth: 10, boxHeight: 10 }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: labelColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 } }
                },
                y: {
                    grid: { color: gridColor },
                    ticks: { color: labelColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 } }
                }
            }
        }
    });
}

function renderShareChart() {
    const ctx = document.getElementById('platformShareChart').getContext('2d');
    
    // Categories distribution
    const selectedMonth = state.dashboardMonth || getCurrentMonthStr();
    const clientTasks = state.tasks.filter(t => (t.client || "RVNL") === state.activeClient && isTaskActiveInMonth(t, selectedMonth));
    let categories = [];
    let dataVals = [];
    let bgColors = [];
    
    const titleEl = document.getElementById("share-chart-title");
    const subTitleEl = document.getElementById("share-chart-subtitle");

    if (isPROnlyClient(state.activeClient)) {
        if (titleEl) titleEl.textContent = "Coverage Sentiment";
        if (subTitleEl) subTitleEl.textContent = "Sentiment breakdown of secure publications";
        
        categories = ['Positive', 'Neutral', 'Negative'];
        let positiveCount = 0;
        let neutralCount = 0;
        let negativeCount = 0;
        
        clientTasks.forEach(t => {
            const list = t.publicationsList || [];
            list.forEach(p => {
                if (p.sentiment === "Positive") positiveCount++;
                else if (p.sentiment === "Neutral") neutralCount++;
                else if (p.sentiment === "Negative") negativeCount++;
            });
        });
        dataVals = [positiveCount, neutralCount, negativeCount];
        bgColors = ['#10b981', '#70687e', '#e60099'];
    } else if (state.activeClient === "iCode") {
        if (titleEl) titleEl.textContent = "Center Share";
        if (subTitleEl) subTitleEl.textContent = "Distribution by centers";
        
        categories = ['Plano', 'Murphy', 'Redmond'];
        dataVals = [
            clientTasks.filter(t => t.centers && t.centers.includes('Plano') && t.status === 'Published/Closed').length,
            clientTasks.filter(t => t.centers && t.centers.includes('Murphy') && t.status === 'Published/Closed').length,
            clientTasks.filter(t => t.centers && t.centers.includes('Redmond') && t.status === 'Published/Closed').length
        ];
        bgColors = ['#e60099', '#ffaa2b', '#7b1fa2'];
    } else {
        if (titleEl) titleEl.textContent = "Category Share";
        if (subTitleEl) subTitleEl.textContent = "Distribution of assets";
        
        if (state.activeClient === "Legrand") {
            categories = ['Social Media', 'PR Update'];
            dataVals = [
                clientTasks.filter(t => t.type === 'Social Media' && t.status === 'Published/Closed').length,
                getPRPublicationsCount(clientTasks)
            ];
            bgColors = ['#10b981', '#9333ea'];
        } else if (state.activeClient === "Kompact AI") {
            categories = ['Social Media', 'PR Update', 'Digital Campaigns'];
            dataVals = [
                clientTasks.filter(t => t.type === 'Social Media' && t.status === 'Published/Closed').length,
                getPRPublicationsCount(clientTasks),
                clientTasks.filter(t => t.type === 'Digital Campaigns' && t.status === 'Published/Closed').length
            ];
            bgColors = ['#10b981', '#9333ea', '#e60099'];
        } else if (state.activeClient === "BT Group") {
            categories = ['Social Media', 'Creative / Collateral'];
            dataVals = [
                clientTasks.filter(t => t.type === 'Social Media' && t.status === 'Published/Closed').length,
                clientTasks.filter(t => t.type === 'Creative / Collateral' && t.status === 'Published/Closed').length
            ];
            bgColors = ['#10b981', '#ffaa2b'];
        } else if (state.activeClient === "Greenshine Solar") {
            categories = ['Social Media', 'PR Update', 'Creative / Collateral', 'Digital Campaigns'];
            dataVals = [
                clientTasks.filter(t => t.type === 'Social Media' && t.status === 'Published/Closed').length,
                getPRPublicationsCount(clientTasks),
                clientTasks.filter(t => t.type === 'Creative / Collateral' && t.status === 'Published/Closed').length,
                clientTasks.filter(t => t.type === 'Digital Campaigns' && t.status === 'Published/Closed').length
            ];
            bgColors = ['#10b981', '#9333ea', '#ffaa2b', '#e60099'];
        } else {
            categories = ['Social Media', 'PR Update', 'Creative / Collateral'];
            dataVals = [
                clientTasks.filter(t => t.type === 'Social Media' && t.status === 'Published/Closed').length,
                getPRPublicationsCount(clientTasks),
                clientTasks.filter(t => t.type === 'Creative / Collateral' && t.status === 'Published/Closed').length
            ];
            bgColors = ['#10b981', '#9333ea', '#ffaa2b'];
        }
    }

    if (state.charts.share) state.charts.share.destroy();

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const labelColor = isDark ? "rgba(249, 245, 248, 0.72)" : "#3a3446";

    state.charts.share = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: categories,
            datasets: [{
                data: dataVals,
                backgroundColor: bgColors,
                borderWidth: 2,
                borderColor: isDark ? '#140f20' : '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: labelColor, font: { family: "'Plus Jakarta Sans', sans-serif", size: 12 }, usePointStyle: true, pointStyle: 'rect', boxWidth: 10, boxHeight: 10 }
                }
            },
            cutout: '70%'
        }
    });
}

function renderDashboardLists() {
    const selectedMonth = state.dashboardMonth || getCurrentMonthStr();
    const clientTasks = state.tasks.filter(t => (t.client || "RVNL") === state.activeClient && isTaskActiveInMonth(t, selectedMonth));
    // 1. Recent Completed Social Media Posts (Published)
    const recentCompleted = clientTasks
        .filter(t => t.type === 'Social Media' && t.status === 'Published/Closed')
        .sort((a, b) => getPublishDateValue(b) - getPublishDateValue(a))
        .slice(0, 5); // Take top 5 from array (most recently added/parsed)
        
    const completedList = document.getElementById("recent-completed-list");
    completedList.innerHTML = "";
    
    if (recentCompleted.length === 0) {
        completedList.innerHTML = '<p class="stat-desc" style="padding: 20px; text-align: center;">No completed posts found.</p>';
    } else {
        recentCompleted.forEach(item => {
            const itemEl = document.createElement("div");
            itemEl.className = "recent-item";
            itemEl.style.cursor = "pointer";
            itemEl.addEventListener("click", () => {
                openDrawer(item.id);
            });
            
            const bgClass = "bg-green";
            const iconClass = "fa-solid fa-share-nodes";
            
            let iconOrImageHtml = `<div class="item-icon ${bgClass}"><i class="${iconClass}"></i></div>`;
            if (item.image) {
                iconOrImageHtml = `
                    <div class="item-icon dashboard-list-thumb" style="background: none; padding: 0; overflow: hidden; border: 1px solid var(--border-color); width: 52px; height: 52px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: transform 0.2s;" title="Click to view full image">
                        <img src="${item.image}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;" />
                    </div>
                `;
            }
            
            itemEl.innerHTML = `
                <div class="item-left">
                    ${iconOrImageHtml}
                    <div class="item-details">
                        <h5>${item.title}</h5>
                        <span>${item.month} ${item.date ? '• ' + item.date : ''}</span>
                    </div>
                </div>
                <div class="item-right">
                    <span class="badge badge-social">${item.subType || 'All Platforms'}</span>
                </div>
            `;
            
            // Handle clicking the thumbnail separately to open full image
            const thumbEl = itemEl.querySelector(".dashboard-list-thumb");
            if (thumbEl) {
                thumbEl.addEventListener("click", (e) => {
                    e.stopPropagation();
                    viewImageInNewWindow(item.image);
                });
                // Add minor hover feedback
                thumbEl.addEventListener("mouseenter", () => { thumbEl.style.transform = "scale(1.05)"; });
                thumbEl.addEventListener("mouseleave", () => { thumbEl.style.transform = "scale(1.0)"; });
            }

            completedList.appendChild(itemEl);
        });
    }

    // 2. Hot Tasks (WIP / Awaiting Review)
    const hotTasks = clientTasks
        .filter(t => ['WIP', 'Sent for internal approval', 'Sent to client', 'Client Approval Pending', 'Pending coverage'].includes(t.status))
        .slice(0, 5);
        
    const hotList = document.getElementById("recent-hot-tasks");
    hotList.innerHTML = "";

    if (hotTasks.length === 0) {
        hotList.innerHTML = '<p class="stat-desc" style="padding: 20px; text-align: center;">No active tasks. Good job!</p>';
    } else {
        hotTasks.forEach(item => {
            const itemEl = document.createElement("div");
            itemEl.className = "recent-item";
            itemEl.style.cursor = "pointer";
            itemEl.addEventListener("click", () => {
                openDrawer(item.id);
            });
            
            let badgeStatus = "status-wip";
            if (item.status === "Sent for internal approval" || item.status === "Pending coverage") badgeStatus = "status-review";
            if (item.status === "Sent to client" || item.status === "Client Approval Pending") badgeStatus = "status-approval";

            let iconOrImageHtml = `<div class="item-icon bg-amber"><i class="fa-solid fa-hourglass-half"></i></div>`;
            if (item.image) {
                iconOrImageHtml = `
                    <div class="item-icon dashboard-list-thumb" style="background: none; padding: 0; overflow: hidden; border: 1px solid var(--border-color); width: 52px; height: 52px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: transform 0.2s;" title="Click to view full image">
                        <img src="${item.image}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;" />
                    </div>
                `;
            }

            itemEl.innerHTML = `
                <div class="item-left">
                    ${iconOrImageHtml}
                    <div class="item-details">
                        <h5>${item.title}</h5>
                        <span>Owner: ${item.owner}</span>
                    </div>
                </div>
                <div class="item-right">
                    <span class="status-pill ${badgeStatus}" style="font-size:10px; padding:3px 8px;">${item.status}</span>
                </div>
            `;

            // Handle clicking the thumbnail separately to open full image
            const thumbEl = itemEl.querySelector(".dashboard-list-thumb");
            if (thumbEl) {
                thumbEl.addEventListener("click", (e) => {
                    e.stopPropagation();
                    viewImageInNewWindow(item.image);
                });
                // Add minor hover feedback
                thumbEl.addEventListener("mouseenter", () => { thumbEl.style.transform = "scale(1.05)"; });
                thumbEl.addEventListener("mouseleave", () => { thumbEl.style.transform = "scale(1.0)"; });
            }

            hotList.appendChild(itemEl);
        });
    }
}

// ====================================================
// UNIFIED TRACKER ENGINE (TABLE & KANBAN RENDERING)
// ====================================================

function renderTracker() {
    // Show or hide the RVNL tracker mode selector container
    const rvnlSelector = document.getElementById("rvnl-mode-selector-container");
    if (rvnlSelector) {
        if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
            rvnlSelector.classList.remove("hidden");
        } else {
            rvnlSelector.classList.add("hidden");
        }
    }

    // Apply filters
    state.filteredTasks = state.tasks.filter(task => {
        // Client filter must always match
        const matchesClient = (task.client || "RVNL") === state.activeClient;
        if (!matchesClient) return false;

        // Apply RVNL Mode Filter (Unified, PR Mode, Creative Mode)
        if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
            if (state.trackerMode === 'pr' && task.type !== "PR Update") return false;
            if (state.trackerMode === 'creative' && task.type === "PR Update") return false;
        }

        // If there is a search query, perform a universal search across all fields and bypass other filters
        if (state.filters.search) {
            const query = state.filters.search.trim().toLowerCase();
            return task.title.toLowerCase().includes(query) || 
                (task.remarks && task.remarks.toLowerCase().includes(query)) || 
                (task.owner && task.owner.toLowerCase().includes(query)) ||
                (task.subType && task.subType.toLowerCase().includes(query)) ||
                (task.publication && task.publication.toLowerCase().includes(query));
        }

        // Otherwise apply normal dropdown filters
        // Type filter
        let matchesType = false;
        if (state.activeClient === "iCode") {
            matchesType = state.filters.type === 'all' || 
                (Array.isArray(task.campaignType) ? task.campaignType.includes(state.filters.type) : task.campaignType === state.filters.type);
        } else {
            matchesType = state.filters.type === 'all' || task.type === state.filters.type;
        }
        
        // Month filter
        const matchesMonth = state.filters.month === 'all' || isTaskActiveInMonth(task, state.filters.month);
        
        // Status filter
        let matchesStatus = false;
        if (state.filters.status === 'all') {
            matchesStatus = true;
        } else if (state.filters.status === 'In Progress') {
            matchesStatus = ['WIP', 'Sent for internal approval', 'Sent to client', 'On hold', 'Sent to journalist', 'Client Approval Pending'].includes(task.status);
        } else {
            matchesStatus = task.status === state.filters.status;
        }
        
        // Owner filter
        const matchesOwner = state.filters.owner === 'all' || task.owner === state.filters.owner;

        // Center filter (iCode only)
        let matchesCenter = true;
        if (state.activeClient === "iCode" && state.filters.center && state.filters.center !== 'all') {
            matchesCenter = task.centers && task.centers.includes(state.filters.center);
        }

        return matchesType && matchesMonth && matchesStatus && matchesOwner && matchesCenter;
    });

    // Sort tracker items by status priority
    const statusPriority = {
        "WIP": 1,
        "Sent for internal approval": 2,
        "Client Approval Pending": 2.5,
        "Sent to client": 3,
        "Sent to journalist": 4,
        "On hold": 5,
        "Published/Closed": 6,
        "Not used by client": 7
    };
    state.filteredTasks.sort((a, b) => {
        if ((state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") && a.type === "PR Update" && b.type === "PR Update") {
            const getPRColorPriority = (status) => {
                const greenStatuses = ["Published/Closed", "Published directly by client"];
                const redStatuses = ["On hold", "Missed opportunity", "Not used by client"];
                if (redStatuses.includes(status)) return 1;
                if (greenStatuses.includes(status)) return 3;
                return 2;
            };
            const colorPriorityA = getPRColorPriority(a.status);
            const colorPriorityB = getPRColorPriority(b.status);
            if (colorPriorityA !== colorPriorityB) {
                return colorPriorityA - colorPriorityB;
            }
        }

        const priorityA = statusPriority[a.status] || 8;
        const priorityB = statusPriority[b.status] || 8;
        if (priorityA !== priorityB) {
            return priorityA - priorityB;
        }
        
        // If both are published, sort chronologically by publish date (ascending: oldest first)
        if (a.status === "Published/Closed" && b.status === "Published/Closed") {
            const dateValA = getPublishDateValue(a);
            const dateValB = getPublishDateValue(b);
            if (dateValA !== dateValB) {
                return dateValB - dateValA;
            }
        }
        
        // Secondary sort for other statuses: newest first
        const timeA = a.createdAt || 0;
        const timeB = b.createdAt || 0;
        return timeB - timeA;
    });

    if (state.activeView === "table") {
        renderTrackerTable();
    } else {
        renderTrackerKanban();
    }
}

// Helper to format long titles with a Read More/Show Less toggle
function formatTaskTitle(title, maxLength = 120) {
    if (!title || title.length <= maxLength) return title || "";
    const truncated = title.substring(0, maxLength).trim() + "...";
    const uniqueId = "title-text-" + Math.floor(Math.random() * 100000000);
    return `
        <span id="${uniqueId}-short" style="line-height: 1.5; display: inline;">${truncated} 
            <button onclick="document.getElementById('${uniqueId}-short').style.display='none'; document.getElementById('${uniqueId}-full').style.display='inline'; return false;" style="background: none; border: none; color: #3b82f6; font-weight: 600; cursor: pointer; padding: 0; font-size: 11px; margin-left: 4px; font-family: inherit; display: inline-block;">Read More</button>
        </span>
        <span id="${uniqueId}-full" style="display: none; line-height: 1.5;">${title} 
            <button onclick="document.getElementById('${uniqueId}-short').style.display='inline'; document.getElementById('${uniqueId}-full').style.display='none'; return false;" style="background: none; border: none; color: #3b82f6; font-weight: 600; cursor: pointer; padding: 0; font-size: 11px; margin-left: 4px; font-family: inherit; display: inline-block;">Show Less</button>
        </span>
    `;
}

// Render Table View
function renderTrackerTable() {
    const tbody = document.getElementById("tracker-table-body");
    tbody.innerHTML = "";

    const total = state.filteredTasks.length;
    const totalPages = Math.ceil(total / state.pageSize) || 1;
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    // Paginate
    const startIdx = (state.currentPage - 1) * state.pageSize;
    const endIdx = Math.min(startIdx + state.pageSize, total);
    const paginated = state.filteredTasks.slice(startIdx, endIdx);

    // Update summary text
    document.getElementById("table-summary-text").textContent = `Showing ${total === 0 ? 0 : startIdx + 1} - ${endIdx} of ${total} tasks`;
    document.getElementById("current-page-num").textContent = state.currentPage;

    // Enable/Disable buttons
    document.getElementById("prev-page-btn").toggleAttribute("disabled", state.currentPage === 1);
    document.getElementById("next-page-btn").toggleAttribute("disabled", state.currentPage === totalPages);

    if (paginated.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">No items match active filters.</td></tr>`;
        return;
    }

    paginated.forEach(task => {
        const tr = document.createElement("tr");
        
        // Type Badge
        let typeBadge = "";
        if (task.type === "Digital Campaigns" || state.activeClient === "Greenshine Solar" || task.client === "Greenshine Solar") {
            const campaignTypes = Array.isArray(task.campaignType) 
                ? task.campaignType 
                : (task.campaignType ? [task.campaignType] : []);
            
            let campBadges = "";
            if (campaignTypes.includes("Organic")) {
                campBadges += `<span class="badge badge-social" style="margin: 0; background: rgba(59, 130, 246, 0.1); color: #3b82f6; border: 1px solid rgba(59, 130, 246, 0.2);"><i class="fa-solid fa-seedling" style="color:#3b82f6;"></i> Organic</span>`;
            }
            if (campaignTypes.includes("Paid")) {
                campBadges += `<span class="badge badge-pr" style="background: rgba(239, 68, 68, 0.12); color: var(--accent-red); border: 1px solid rgba(239, 68, 68, 0.2); margin: 0;"><i class="fa-solid fa-coins" style="color: var(--accent-red);"></i> Paid</span>`;
            }

            let catBadge = "";
            if (task.type === "Digital Campaigns") {
                catBadge = `<span class="badge badge-creative" style="background: rgba(139, 92, 246, 0.12); color: var(--accent-purple); border: 1px solid rgba(139, 92, 246, 0.2);"><i class="fa-solid fa-rectangle-ad"></i> Digital Campaign</span>`;
            } else if (task.type === "Social Media") {
                catBadge = `<span class="badge badge-social"><i class="fa-solid fa-share-nodes" style="color:#3b82f6;"></i> Social</span>`;
            } else if (task.type === "PR Update") {
                catBadge = `<span class="badge badge-pr"><i class="fa-solid fa-bullhorn"></i> PR</span>`;
            } else {
                catBadge = `<span class="badge badge-creative"><i class="fa-solid fa-palette"></i> Design</span>`;
            }
            
            typeBadge = `<div style="display: flex; flex-direction: column; gap: 4px; align-items: flex-start;">${catBadge}${campBadges ? `<div style="display: flex; gap: 4px; flex-wrap: wrap;">${campBadges}</div>` : ''}</div>`;
        } else if (state.activeClient === "iCode" || task.client === "iCode") {
            const campaignTypes = Array.isArray(task.campaignType) 
                ? task.campaignType 
                : (task.campaignType ? [task.campaignType] : ["Organic"]);
            
            typeBadge = '<div style="display: flex; gap: 6px; flex-wrap: wrap;">';
            if (campaignTypes.includes("Organic")) {
                typeBadge += `<span class="badge badge-social" style="margin: 0;"><i class="fa-solid fa-seedling" style="color:#3b82f6;"></i> Organic</span>`;
            }
            if (campaignTypes.includes("Paid")) {
                typeBadge += `<span class="badge badge-pr" style="background: rgba(239, 68, 68, 0.12); color: var(--accent-red); border: 1px solid rgba(239, 68, 68, 0.2); margin: 0;"><i class="fa-solid fa-coins" style="color: var(--accent-red);"></i> Paid</span>`;
            }
            if (campaignTypes.length === 0) {
                typeBadge += `<span class="badge badge-social" style="margin: 0;"><i class="fa-solid fa-seedling" style="color:#3b82f6;"></i> Organic</span>`;
            }
            typeBadge += '</div>';
        } else if (task.type === "Social Media") {
            typeBadge = `<span class="badge badge-social"><i class="fa-solid fa-share-nodes" style="color:#3b82f6;"></i> Social</span>`;
        } else if (task.type === "PR Update") {
            let podcastBadge = "";
            if (task.subType === "Podcasts" || task.subType === "Podcast") {
                podcastBadge = `<div style="margin-top: 4px;"><span class="badge" style="background: rgba(168, 85, 247, 0.15); color: #a855f7; border: 1px solid rgba(168, 85, 247, 0.3); font-size: 10px; padding: 2px 6px;"><i class="fa-solid fa-podcast"></i> Podcast</span></div>`;
            }
            typeBadge = `<span class="badge badge-pr"><i class="fa-solid fa-bullhorn"></i> PR</span>${podcastBadge}`;
            if (task.priority) {
                const prioClass = task.priority.toLowerCase();
                typeBadge += `<div style="margin-top: 4px;"><span class="pr-priority-badge pr-priority-${prioClass}"><i class="fa-solid fa-circle" style="font-size: 5px; vertical-align: middle; margin-right: 3px;"></i>${task.priority}</span></div>`;
            }
        } else {
            if (task.subType === "Video") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-video"></i> Video</span>`;
            } else if (task.subType === "Newsletter") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-envelope-open-text"></i> Newsletter</span>`;
            } else if (task.subType === "Print Ad" || task.subType === "Magazine Ad") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-rectangle-ad"></i> Print Ad</span>`;
            } else if (task.subType === "Blog") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-blog"></i> Blog</span>`;
            } else if (task.subType === "Website") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-globe"></i> Website</span>`;
            } else if (task.subType === "Brochure") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-book-open"></i> Brochure</span>`;
            } else if (task.subType === "Reports" || task.subType === "Report") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-chart-pie"></i> Reports</span>`;
            } else if (task.subType === "Banner") {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-image"></i> Banner / Standee</span>`;
            } else if (task.subType === "Other" || task.subType === "Other / Misc" || task.subType === "Document") {
                const isGreenshine = (state.activeClient === "Greenshine Solar" || task.client === "Greenshine Solar");
                const label = isGreenshine ? "BTL Activity" : "Document";
                const icon = isGreenshine ? "fa-bullhorn" : "fa-file-lines";
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid ${icon}"></i> ${label}</span>`;
            } else {
                typeBadge = `<span class="badge badge-creative"><i class="fa-solid fa-palette"></i> Design</span>`;
            }
        }

        // Status Pill
        let statusClass = "status-wip";
        if ((state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") && task.type === "PR Update") {
            const greenStatuses = ["Published/Closed", "Published directly by client"];
            const redStatuses = ["On hold", "Missed opportunity", "Not used by client", "Coverage did not appear"];
            if (greenStatuses.includes(task.status)) {
                statusClass = "status-published";
            } else if (redStatuses.includes(task.status)) {
                statusClass = "status-missed";
            } else {
                statusClass = "status-wip";
            }
        } else {
            if (task.status === "Published/Closed") statusClass = "status-published";
            if (task.status === "Sent for internal approval") statusClass = "status-review";
            if (task.status === "Sent to client" || task.status === "Client Approval Pending") statusClass = "status-approval";
            if (task.status === "Not used by client") statusClass = "status-hold";
            if (task.status === "Missed opportunity" || task.status === "Coverage did not appear") statusClass = "status-missed";
            if (task.status === "Pending coverage") statusClass = "status-review";
        }
        const statusPill = `<span class="status-pill ${statusClass}">${task.status}</span>`;

        // Links list
        let linksHtml = '<div class="links-flex">';
        if (task.liveLink && task.liveLink.startsWith("http")) {
            linksHtml += `<a href="${task.liveLink}" target="_blank" class="link-circle li-link" title="Live LinkedIn/X URL"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
        }
        if (task.canvaLink && task.canvaLink.startsWith("http")) {
            linksHtml += `<a href="${task.canvaLink}" target="_blank" class="link-circle canva-link" title="Canva Design"><i class="fa-solid fa-pen-nib"></i></a>`;
        }
        if (task.image) {
            linksHtml += `<a href="#" class="link-circle img-link btn-view-image" data-id="${task.id}" title="View Media Clipping"><i class="fa-solid fa-image"></i></a>`;
        }
        if (task.referenceLinks && task.referenceLinks.length > 0) {
            task.referenceLinks.forEach(refLink => {
                if (refLink.url && refLink.url.startsWith("http")) {
                    const label = refLink.label ? refLink.label : "Reference Link";
                    linksHtml += `<a href="${refLink.url}" target="_blank" class="link-circle" style="background: rgba(139,92,246,0.1); border-color: rgba(139,92,246,0.25); color: #8b5cf6;" title="${label}"><i class="fa-solid fa-link"></i></a>`;
                }
            });
        }
        if (task.type === "Digital Campaigns") {
            if (task.adCreativeLink && task.adCreativeLink.startsWith("http") && !linksHtml.includes(task.adCreativeLink)) {
                linksHtml += `<a href="${task.adCreativeLink}" target="_blank" class="link-circle canva-link" title="Ad Creative Link (Canva/Drive)"><i class="fa-solid fa-pen-nib"></i></a>`;
            }
            if (task.targetUrl && task.targetUrl.startsWith("http") && !linksHtml.includes(task.targetUrl)) {
                linksHtml += `<a href="${task.targetUrl}" target="_blank" class="link-circle li-link" title="Target URL / Landing Page"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>`;
            }
        }
        linksHtml += '</div>';

        // PR Specific details to display
        let prDetails = "";
        if (task.type === "PR Update") {
            let pubsListHtml = "";
            const list = task.publicationsList || [];
            if (list.length > 0) {
                pubsListHtml = `<div class="pr-pubs-list-tracker" style="display:flex; flex-direction:column; gap:6px; margin-top:6px; background:rgba(255,255,255,0.01); border:1px solid var(--border-color); border-radius:8px; padding:8px 10px;">`;
                list.forEach((pub, pIdx) => {
                    pubsListHtml += `
                        <div class="pr-pub-tracker-item" style="display:flex; align-items:center; justify-content:space-between; gap:10px; font-size:11px;">
                            <div style="display:flex; align-items:center; gap:8px;">
                                ${pub.image ? `
                                <div style="position:relative; width:22px; height:22px; border-radius:4px; overflow:hidden; border:1px solid var(--border-color); cursor:pointer;" onclick="viewImageInNewWindow('${pub.image}')" title="Click to view media clipping">
                                    <img src="${pub.image}" style="width:100%; height:100%; object-fit:cover;">
                                </div>` : `<div style="width:22px; height:22px; border-radius:4px; background:rgba(255,255,255,0.05); border:1px solid var(--border-color);"></div>`}
                                <span style="font-weight:600; color:var(--text-primary);">${pub.name || 'Unnamed Publication'}</span>
                                ${pub.date ? `<span style="font-size:10px; color:var(--text-muted); margin-left:6px;">(${pub.date})</span>` : ''}
                            </div>
                            ${pub.link ? `<a href="${pub.link}" target="_blank" style="color:var(--accent-blue); text-decoration:none; font-size:10px; display:inline-flex; align-items:center; gap:2px;"><i class="fa-solid fa-arrow-up-right-from-square" style="font-size:9px;"></i> Live Link</a>` : ''}
                        </div>
                    `;
                });
                pubsListHtml += `</div>`;
            } else if (task.publication) {
                pubsListHtml = `<div style="font-size:11px; color:var(--text-muted); margin-top:4px;"><strong>Pub:</strong> ${task.publication}</div>`;
            }
            
            prDetails = `<div style="font-size:11.5px; color:var(--text-muted); margin-top:4px;">
                ${task.spokesperson ? '<strong>Spokesperson:</strong> ' + task.spokesperson : ''}
                ${pubsListHtml}
            </div>`;
        }

        // Inline Image for Tracker Table
        let trackerImageHtml = "";
        if (task.image && task.type !== "PR Update") {
            trackerImageHtml = `
                <div class="tracker-item-thumbnail btn-view-image" data-id="${task.id}">
                    <img src="${task.image}" loading="lazy" alt="thumbnail">
                </div>
            `;
        }

        let wipDetailsHtml = "";
        if ((task.status === "WIP" || task.status === "Sent for internal approval") && (task.wipWho || task.wipWhy)) {
            wipDetailsHtml = `<div style="font-size: 11px; margin-top: 5px; display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
                ${task.wipWho ? `<span style="background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.15); color: var(--accent-amber); padding: 1px 6px; border-radius: 4px; font-weight: 500; display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-user-clock" style="font-size: 10px;"></i> Pending with: ${task.wipWho}</span>` : ''}
                ${task.wipWhy ? `<span style="color: var(--text-secondary); display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-comment-dots" style="color: var(--text-muted); font-size: 10px;"></i> ${task.wipWhy}</span>` : ''}
            </div>`;
        }

        // iCode Centers tags
        let centersHtml = "";
        if ((state.activeClient === "iCode" || task.client === "iCode") && task.centers && task.centers.length > 0) {
            centersHtml = `<div style="display: flex; gap: 4px; margin-top: 5px; flex-wrap: wrap;">` + 
                task.centers.map(c => `<span style="background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.15); color: var(--accent-blue); padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 600;"><i class="fa-solid fa-location-dot" style="font-size: 9px; margin-right: 2px;"></i> ${c}</span>`).join('') + 
                `</div>`;
        }

        // Remarks (Details & Comments)
        let remarksHtml = "";
        if (task.remarks && task.remarks.trim() !== "") {
            remarksHtml = `<div style="font-size: 12px; color: var(--text-secondary); margin-top: 4px; line-height: 1.4; max-width: 420px; overflow-wrap: break-word; word-break: break-word; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;" title="${task.remarks.replace(/"/g, '&quot;')}">${task.remarks}</div>`;
        }

        const titleAndImageHtml = trackerImageHtml 
            ? `<div class="tracker-item-flex">
                 ${trackerImageHtml}
                 <div class="tracker-item-details">
                     <div style="font-weight:600; line-height:1.5;">${formatTaskTitle(task.title)}</div>
                     ${remarksHtml}
                     ${prDetails}
                     ${wipDetailsHtml}
                     ${centersHtml}
                 </div>
               </div>`
            : `<div class="tracker-item-details">
                 <div style="font-weight:600; line-height:1.5;">${formatTaskTitle(task.title)}</div>
                 ${remarksHtml}
                 ${prDetails}
                 ${wipDetailsHtml}
                 ${centersHtml}
               </div>`;

        let deadlineBadgeHtml = "";
        if (task.type === "PR Update" && task.targetCompletionDate) {
            const dlStatus = getPRDeadlineStatus(task);
            if (dlStatus) {
                deadlineBadgeHtml = `<div style="margin-top: 4px;"><span class="deadline-status-badge deadline-${dlStatus.status}">${dlStatus.text}</span></div>`;
            }
        }

        const isPR = task.type === "PR Update";
        const isDC = task.type === "Digital Campaigns";
        const toggleBtnHtml = (isPR || isDC) ? `<button class="action-btn-mini btn-toggle-task-details" data-id="${task.id}" title="Toggle Detailed View"><i class="fa-solid fa-chevron-down"></i></button>` : '';

        tr.innerHTML = `
            <td>${typeBadge}</td>
            <td>${titleAndImageHtml}</td>
            <td>${statusPill}</td>
            <td>
                <div>${task.month}</div>
                <div style="font-size:11px; color:var(--text-muted);">${task.date || task.week || ''}</div>
                ${deadlineBadgeHtml}
            </td>
            <td style="font-weight: 500;">${task.owner}</td>
            <td>${linksHtml}</td>
            <td>
                <div class="actions-flex">
                    ${toggleBtnHtml}
                    ${(getUserClientPermission(state.currentUserEmail, task.client || state.activeClient) === "ReadOnly") ? `
                        <button class="action-btn-mini edit-btn" data-id="${task.id}" title="View Details" style="background: rgba(59, 130, 246, 0.1); color: var(--accent-blue);"><i class="fa-solid fa-eye"></i></button>
                    ` : `
                        <button class="action-btn-mini edit-btn" data-id="${task.id}" title="Edit"><i class="fa-solid fa-pencil"></i></button>
                        <button class="action-btn-mini duplicate-btn" data-id="${task.id}" title="Duplicate"><i class="fa-solid fa-copy"></i></button>
                        <button class="action-btn-mini delete-btn" data-id="${task.id}" title="Delete"><i class="fa-solid fa-trash"></i></button>
                    `}
                </div>
            </td>
        `;
        tbody.appendChild(tr);

        if (isDC) {
            const detailsTr = document.createElement("tr");
            detailsTr.id = `pr-details-row-${task.id}`;
            detailsTr.className = "pr-details-row";
            detailsTr.style.display = "none";

            const platformsHtml = task.platforms && task.platforms.length > 0 
                ? task.platforms.map(p => `<span style="background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); color: var(--text-primary); padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 500; display: inline-block;">${p}</span>`).join(' ') 
                : `<span style="color: var(--text-muted); font-style: italic;">No Platforms</span>`;
                
            const budgetVal = task.campaignBudget ? Number(task.campaignBudget) : 0;
            const convVal = task.leadsConversionsClicks ? Number(task.leadsConversionsClicks) : 0;
            const cplVal = convVal > 0 ? (budgetVal / convVal).toFixed(2) : "0.00";

            detailsTr.innerHTML = `
                <td colspan="7">
                    <div class="pr-details-expanded" id="pr-expanded-container-${task.id}" style="padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; background: var(--bg-secondary); border: 1px solid var(--border-color); border-top: none; border-radius: 0 0 8px 8px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);">
                        <div style="font-weight: 600; color: var(--accent-purple); font-size: 12.5px; display: flex; align-items: center; gap: 6px;">
                            <i class="fa-solid fa-rectangle-ad"></i> Digital Campaign Details
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; font-size: 12px; line-height: 1.45;">
                            <div>
                                <strong style="color: var(--text-secondary);">Platforms:</strong>
                                <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-top: 4px;">${platformsHtml}</div>
                            </div>
                            <div>
                                <strong style="color: var(--text-secondary);">Campaign Stats & Spend:</strong>
                                <div style="margin-top: 4px; display: flex; flex-direction: column; gap: 2px; color: var(--text-primary);">
                                    <span>Budget / Spend: <strong>₹${budgetVal.toLocaleString('en-IN')}</strong></span>
                                    <span>Leads / Conversions / Clicks: <strong>${convVal.toLocaleString()}</strong></span>
                                    <span>CPL / CPC: <strong>₹${cplVal}</strong></span>
                                </div>
                            </div>
                            <div>
                                <strong style="color: var(--text-secondary);">Campaign Links & Media:</strong>
                                <div style="margin-top: 4px; display: flex; flex-direction: column; gap: 6px;">
                                    ${task.adCreativeLink ? `<a href="${task.adCreativeLink}" target="_blank" style="color: var(--accent-blue); text-decoration: none; display: inline-flex; align-items: center; gap: 4px; font-weight: 500;"><i class="fa-solid fa-pen-nib"></i> Ad Creative Link (Canva/Drive)</a>` : '<span style="color: var(--text-muted); font-style: italic;">No Creative Link</span>'}
                                    ${task.targetUrl ? `<a href="${task.targetUrl}" target="_blank" style="color: var(--accent-blue); text-decoration: none; display: inline-flex; align-items: center; gap: 4px; font-weight: 500;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Target URL / Landing Page</a>` : '<span style="color: var(--text-muted); font-style: italic;">No Target URL</span>'}
                                </div>
                                ${task.image ? `
                                <div style="margin-top: 10px; position:relative; width:120px; height:75px; border-radius:6px; overflow:hidden; border:1px solid var(--border-color); cursor:pointer;" onclick="viewImageInNewWindow('${task.image}')" title="Click to view full size">
                                    <img src="${task.image}" style="width:100%; height:100%; object-fit:cover;">
                                </div>` : ''}
                            </div>
                        </div>
                    </div>
                </td>
            `;
            tbody.appendChild(detailsTr);
        }

        if (isPR) {
            const detailsTr = document.createElement("tr");
            detailsTr.id = `pr-details-row-${task.id}`;
            detailsTr.className = "pr-details-row";
            detailsTr.style.display = "none";
            
            let pubsTableHtml = "";
            const list = task.publicationsList || [];
            if (list.length > 0) {
                pubsTableHtml = `
                    <div class="pr-publications-detail-table-wrapper">
                        <table class="pr-publications-detail-table">
                            <thead>
                                <tr>
                                    <th>Clipping</th>
                                    <th>Publication</th>
                                    <th>Date</th>
                                    <th>Headline</th>
                                    <th>Type</th>
                                    <th>Journalist</th>
                                    <th>Tier</th>
                                    <th>Sentiment</th>
                                    <th>Syndication</th>
                                    <th>Agency Gen</th>
                                    <th>Key Messages</th>
                                </tr>
                            </thead>
                            <tbody>
                `;
                list.forEach(pub => {
                    const sentimentDot = pub.sentiment 
                        ? `<span class="sentiment-dot sentiment-${pub.sentiment.toLowerCase()}" title="${pub.sentiment}"></span>${pub.sentiment}` 
                        : `<span style="color:var(--text-muted); font-style:italic;">N/A</span>`;
                    
                    pubsTableHtml += `
                        <tr>
                            <td>
                                ${pub.image ? `
                                <div style="width:24px; height:24px; border-radius:4px; overflow:hidden; border:1px solid var(--border-color); cursor:pointer;" onclick="viewImageInNewWindow('${pub.image}')">
                                    <img src="${pub.image}" style="width:100%; height:100%; object-fit:cover;">
                                </div>` : `<div style="width:24px; height:24px; border-radius:4px; background:rgba(255,255,255,0.05); border:1px solid var(--border-color);"></div>`}
                            </td>
                            <td>
                                <div style="font-weight:600; color:var(--text-primary);">${pub.name || 'N/A'}</div>
                                ${pub.link ? `<a href="${pub.link}" target="_blank" style="color:var(--accent-blue); text-decoration:none; font-size:10px; display:inline-flex; align-items:center; gap:2px; margin-top:2px;"><i class="fa-solid fa-arrow-up-right-from-square" style="font-size:8px;"></i> View Link</a>` : ''}
                            </td>
                            <td>${pub.date || 'N/A'}</td>
                            <td style="max-width: 140px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${pub.headline || ''}">${pub.headline || 'N/A'}</td>
                            <td>${pub.coverageType || 'N/A'}</td>
                            <td>${pub.journalist || 'N/A'}</td>
                            <td>${pub.tier || 'N/A'}</td>
                            <td>${sentimentDot}</td>
                            <td>${pub.syndication || 'N/A'}</td>
                            <td>${pub.agencyGenerated || 'N/A'}</td>
                            <td style="max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${pub.keyMessages || ''}">${pub.keyMessages || 'N/A'}</td>
                        </tr>
                    `;
                });
                pubsTableHtml += `
                            </tbody>
                        </table>
                    </div>
                `;
            } else {
                pubsTableHtml = `<div style="text-align: center; color: var(--text-muted); font-size: 11px; padding: 12px; background: rgba(255,255,255,0.01); border: 1px dashed var(--border-color); border-radius: 8px;">No dynamic publication records added.</div>`;
            }
            
            let campTypeTags = "";
            const campTypes = Array.isArray(task.campaignType) ? task.campaignType : (task.campaignType ? [task.campaignType] : []);
            if (campTypes.length > 0) {
                campTypeTags = campTypes.map(ct => `<span class="badge" style="background: rgba(245, 158, 11, 0.12); color: var(--accent-orange); border: 1px solid rgba(245, 158, 11, 0.2); margin-right: 4px; margin-bottom: 4px;">${ct}</span>`).join('');
            } else {
                campTypeTags = `<span style="color:var(--text-muted); font-style:italic;">None</span>`;
            }

            detailsTr.innerHTML = `
                <td colspan="7" style="padding: 0; background: var(--bg-primary);">
                    <div class="pr-expanded-details-container" id="pr-expanded-container-${task.id}">
                        <div class="pr-details-grid">
                            <div class="pr-deadlines-summary-box">
                                <h5>PR Deadlines & Attribution</h5>
                                <div class="pr-summary-row">
                                    <span class="pr-summary-label">Priority:</span>
                                    <span class="pr-summary-val">${task.priority || 'Medium'}</span>
                                </div>
                                <div class="pr-summary-row">
                                    <span class="pr-summary-label">${task.client === 'RVNL' ? 'Activity Initiated:' : 'Target Completion:'}</span>
                                    <span class="pr-summary-val">${task.targetCompletionDate || 'N/A'}</span>
                                </div>
                                <div class="pr-summary-row">
                                    <span class="pr-summary-label">${task.client === 'RVNL' ? 'Activity Closed:' : 'Opportunity Deadline:'}</span>
                                    <span class="pr-summary-val">${task.opportunityDeadline || 'N/A'}</span>
                                </div>
                                <div class="pr-summary-row" style="margin-top: 10px;">
                                    <span class="pr-summary-label">Attribution:</span>
                                    <span class="pr-summary-val" style="display:flex; flex-wrap:wrap;">${campTypeTags}</span>
                                </div>
                            </div>
                            <div>
                                <h5 style="margin-top: 0; margin-bottom: 10px; font-family: var(--font-heading); font-size: 12px; font-weight: 600; color: var(--text-primary);">Publication Coverage Details</h5>
                                ${pubsTableHtml}
                            </div>
                        </div>
                    </div>
                </td>
            `;
            tbody.appendChild(detailsTr);
        }
    });

    // Add inline event listeners to the action buttons
    tbody.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => openDrawer(btn.getAttribute("data-id")));
    });
    tbody.querySelectorAll(".duplicate-btn").forEach(btn => {
        btn.addEventListener("click", () => duplicateTask(btn.getAttribute("data-id")));
    });
    tbody.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => deleteTask(btn.getAttribute("data-id")));
    });
    tbody.querySelectorAll(".btn-view-image").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const id = btn.getAttribute("data-id");
            const task = state.tasks.find(t => t.id === id);
            if (task && task.image) {
                viewImageInNewWindow(task.image);
            }
        });
    });

    tbody.querySelectorAll(".btn-toggle-task-details").forEach(btn => {
        btn.addEventListener("click", () => {
            const taskId = btn.getAttribute("data-id");
            const row = document.getElementById(`pr-details-row-${taskId}`);
            const container = document.getElementById(`pr-expanded-container-${taskId}`);
            if (row && container) {
                btn.classList.toggle("active");
                if (row.style.display === "none") {
                    row.style.display = "table-row";
                    container.classList.add("active");
                } else {
                    container.classList.remove("active");
                    row.style.display = "none";
                }
            }
        });
    });
}

// Render Kanban Board View (Drag-and-Drop)
function renderTrackerKanban() {
    const statuses = ["WIP", "Sent for internal approval", "Sent to client", "Published/Closed", "Not used by client"];
    
    // Reset columns
    const columns = {
        "WIP": document.getElementById("kanban-wip"),
        "Sent for internal approval": document.getElementById("kanban-review"),
        "Sent to client": document.getElementById("kanban-approval"),
        "Published/Closed": document.getElementById("kanban-published"),
        "Not used by client": document.getElementById("kanban-hold")
    };

    statuses.forEach(status => {
        columns[status].innerHTML = "";
    });

    // Group items
    const counts = { "WIP": 0, "Sent for internal approval": 0, "Sent to client": 0, "Published/Closed": 0, "Not used by client": 0 };

    state.filteredTasks.forEach(task => {
        let colStatus = task.status;
        if (colStatus === "On hold" || colStatus === "On Hold") {
            colStatus = "Not used by client";
        } else if (colStatus === "Sent to journalist") {
            colStatus = "WIP";
        } else if (colStatus === "Client Approval Pending") {
            colStatus = "Sent to client";
        } else if (!statuses.includes(colStatus)) {
            colStatus = "WIP";
        }

        counts[colStatus]++;
        
        const card = document.createElement("div");
        card.className = "kanban-card";
        const isReadOnly = (getUserClientPermission(state.currentUserEmail, task.client || state.activeClient) === "ReadOnly");
        card.setAttribute("draggable", isReadOnly ? "false" : "true");
        card.setAttribute("data-id", task.id);
        
        // Drag events
        card.addEventListener("dragstart", (e) => {
            if (isReadOnly) {
                e.preventDefault();
                return;
            }
            e.dataTransfer.setData("text/plain", task.id);
            card.style.opacity = "0.5";
        });
        card.addEventListener("dragend", () => {
            card.style.opacity = "1";
        });

        // Click to edit
        card.addEventListener("click", (e) => {
            // Check if link, btn, or image cover clicked, otherwise edit card
            if (e.target.tagName !== "A" && e.target.tagName !== "I" && !e.target.classList.contains("link-circle") && !e.target.closest(".kanban-card-image")) {
                openDrawer(task.id);
            }
        });

        // Tag label
        // Tag label
        let tagColor = "var(--accent-blue)";
        const isGreenshineCard = (state.activeClient === "Greenshine Solar" || task.client === "Greenshine Solar");
        let otherLabel = isGreenshineCard ? "BTL Activity" : "Document";
        let tagLabel = (task.subType === "Magazine Ad" || task.subType === "Print Ad") ? "Print Ad" : ((task.subType === "Other" || task.subType === "Other / Misc" || task.subType === "Document") ? otherLabel : (task.subType || task.type));
        if (task.type === "Digital Campaigns" || state.activeClient === "Greenshine Solar" || task.client === "Greenshine Solar") {
            const campaignTypes = Array.isArray(task.campaignType) 
                ? task.campaignType 
                : (task.campaignType ? [task.campaignType] : []);
            
            let prefix = "";
            if (campaignTypes.includes("Organic") && campaignTypes.includes("Paid")) {
                prefix = "Paid & Organic ";
                tagColor = "var(--accent-purple)";
            } else if (campaignTypes.includes("Paid")) {
                prefix = "Paid ";
                tagColor = "var(--accent-red)";
            } else if (campaignTypes.includes("Organic")) {
                prefix = "Organic ";
                tagColor = "var(--accent-blue)";
            }

            if (task.type === "Digital Campaigns") {
                tagLabel = prefix + "Digital Campaign";
                if (!prefix) {
                    tagColor = "var(--accent-purple)";
                }
            } else if (task.type === "Social Media") {
                tagLabel = prefix + "Social Media";
            } else if (task.type === "PR Update") {
                tagLabel = prefix + "PR Update";
            } else {
                tagLabel = prefix + (task.subType || task.type);
            }
        } else if (state.activeClient === "iCode" || task.client === "iCode") {
            const campaignTypes = Array.isArray(task.campaignType) 
                ? task.campaignType 
                : (task.campaignType ? [task.campaignType] : ["Organic"]);
            
            if (campaignTypes.includes("Organic") && campaignTypes.includes("Paid")) {
                tagColor = "var(--accent-purple)";
                tagLabel = task.subType ? `Paid & Organic: ${task.subType}` : "Paid & Organic Campaign";
            } else if (campaignTypes.includes("Paid")) {
                tagColor = "var(--accent-red)";
                tagLabel = task.subType ? `Paid: ${task.subType}` : "Paid Campaign";
            } else {
                tagColor = "var(--accent-blue)";
                tagLabel = task.subType ? `Organic: ${task.subType}` : "Organic Campaign";
            }
        } else {
            if (task.type === "PR Update") tagColor = "var(--accent-purple)";
            if (task.type === "Creative / Collateral") tagColor = "var(--accent-amber)";
        }

        // Links html quick view
        let linksQuick = "";
        if (task.liveLink && task.liveLink.startsWith("http")) {
            const p = getPlatformIcon(task.subType);
            linksQuick += `<a href="${task.liveLink}" target="_blank" class="quick-link-ico" title="${p.label}" style="color:${p.color};"><i class="${p.icon}"></i></a>`;
        }
        if (task.canvaLink && task.canvaLink.startsWith("http")) {
            linksQuick += `<a href="${task.canvaLink}" target="_blank" class="quick-link-ico" title="Canva"><i class="fa-solid fa-pen-nib"></i></a>`;
        }
        if (task.image) {
            linksQuick += `<a href="#" class="quick-link-ico kanban-view-img-btn" data-id="${task.id}" title="Media Clipping"><i class="fa-solid fa-image"></i></a>`;
        }

        let kanbanCoverHtml = "";
        if (task.image) {
            kanbanCoverHtml = `
                <div class="kanban-card-image" data-id="${task.id}" style="width: 100%; height: 90px; border-radius: 6px; overflow: hidden; margin-bottom: 8px; border: 1px solid var(--border-color); background: var(--bg-primary); cursor: pointer;">
                    <img src="${task.image}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;" alt="cover">
                </div>
            `;
        }

        let kanbanCommentHtml = "";
        if ((colStatus === "WIP" || colStatus === "Sent for internal approval") && (task.wipWho || task.wipWhy)) {
            kanbanCommentHtml = `
                <div class="kanban-card-comments" style="background: var(--bg-secondary); border-radius: 8px; padding: 10px; margin-top: 10px; border-left: 3px solid var(--accent-amber); font-size: 11.5px; border-top: 1px solid var(--border-color); border-right: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color);">
                    ${task.wipWho ? `<div style="font-weight: 600; margin-bottom: 4px; color: var(--text-primary); display: flex; align-items: center; gap: 4px;"><i class="fa-solid fa-user-clock" style="color: var(--accent-amber);"></i> ${task.wipWho}</div>` : ''}
                    ${task.wipWhy ? `<div style="color: var(--text-secondary); line-height: 1.35; font-style: italic;">"${task.wipWhy}"</div>` : ''}
                </div>
            `;
        }

        let kanbanDcDetailsHtml = "";
        if (task.type === "Digital Campaigns") {
            const platforms = task.platforms && task.platforms.length > 0 
                ? task.platforms.join(", ") 
                : "No platforms";
            const budgetVal = task.campaignBudget ? Number(task.campaignBudget) : 0;
            const convVal = task.leadsConversionsClicks ? Number(task.leadsConversionsClicks) : 0;
            const cplVal = convVal > 0 ? (budgetVal / convVal).toFixed(2) : "0.00";
            
            kanbanDcDetailsHtml = `
                <div style="background: var(--bg-secondary); border-radius: 8px; padding: 10px; margin-top: 10px; border-left: 3px solid var(--accent-purple); font-size: 11px; border-top: 1px solid var(--border-color); border-right: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); line-height: 1.45;">
                    <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 4px;"><i class="fa-solid fa-rectangle-ad"></i> Digital Campaign Specs</div>
                    <div>Platforms: <span style="color: var(--text-primary); font-weight: 500;">${platforms}</span></div>
                    <div>Budget: <span style="color: var(--text-primary); font-weight: 500;">₹${budgetVal.toLocaleString('en-IN')}</span></div>
                    <div>Conversions: <span style="color: var(--text-primary); font-weight: 500;">${convVal.toLocaleString()}</span></div>
                    <div>CPL/CPC: <span style="color: var(--text-primary); font-weight: 500;">₹${cplVal}</span></div>
                </div>
            `;
        }

        // iCode Centers tags for Kanban
        let kanbanCentersHtml = "";
        if ((state.activeClient === "iCode" || task.client === "iCode") && task.centers && task.centers.length > 0) {
            kanbanCentersHtml = `<div style="display: flex; gap: 4px; margin-bottom: 8px; flex-wrap: wrap;">` + 
                task.centers.map(c => `<span style="background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.15); color: var(--accent-blue); padding: 1px 5px; border-radius: 4px; font-size: 9.5px; font-weight: 600;"><i class="fa-solid fa-location-dot" style="font-size: 8px; margin-right: 1px;"></i> ${c}</span>`).join('') + 
                `</div>`;
        }

        // Remarks (Details & Comments) for Kanban
        let kanbanRemarksHtml = "";
        if (task.remarks && task.remarks.trim() !== "") {
            kanbanRemarksHtml = `<div class="card-remarks" style="font-size: 11px; color: var(--text-secondary); margin-bottom: 8px; line-height: 1.35; white-space: pre-line;">${task.remarks}</div>`;
        }

        card.innerHTML = `
            ${kanbanCoverHtml}
            <span class="card-tag" style="color:${tagColor};">${tagLabel}</span>
            <div class="card-title" style="font-weight: 600; margin-bottom: 4px;">${task.title}</div>
            ${kanbanRemarksHtml}
            ${kanbanCentersHtml}
            ${kanbanCommentHtml}
            ${kanbanDcDetailsHtml}
            <div class="card-links-quick">${linksQuick}</div>
            <div class="card-meta">
                <span class="card-owner"><i class="fa-solid fa-user"></i> ${task.owner}</span>
                <span class="card-date">${task.date || task.month.split(" ")[0]}</span>
            </div>
        `;

        columns[colStatus].appendChild(card);
    });

    // Update column counters
    statuses.forEach(status => {
        const colEl = columns[status].parentElement;
        colEl.querySelector(".column-count").textContent = counts[status];
        
        // Drag Over / Drop event setup for columns
        const container = columns[status];
        container.addEventListener("dragover", (e) => {
            e.preventDefault();
            container.style.backgroundColor = "rgba(59, 130, 246, 0.04)";
        });
        container.addEventListener("dragleave", () => {
            container.style.backgroundColor = "";
        });
        container.addEventListener("drop", async (e) => {
            e.preventDefault();
            container.style.backgroundColor = "";
            const taskId = e.dataTransfer.getData("text/plain");
            const task = state.tasks.find(t => t.id === taskId);
            if (task) {
                if (getUserClientPermission(state.currentUserEmail, task.client || state.activeClient) === "ReadOnly") {
                    alert(`Access Denied: You have Read-Only permissions for ${task.client || state.activeClient}.`);
                    return;
                }
                if (task.status !== status) {
                    const originalStatus = task.status;
                    task.status = status;
                    const carryResult = await updateCarryForwardTaskMonth(task, state.filters.month);
                    if (carryResult === "cancel") {
                        task.status = originalStatus;
                        renderTracker();
                        return;
                    }
                    saveData(task);
                    renderTracker(); // Refresh kanban cards
                }
            }
        });
    });

    // Event listener for images inside kanban cards
    document.querySelectorAll(".kanban-view-img-btn, .kanban-card-image").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const id = btn.getAttribute("data-id");
            const task = state.tasks.find(t => t.id === id);
            if (task && task.image) {
                viewImageInNewWindow(task.image);
            }
        });
    });
}

// ====================================================
// REPORT BUILDER VIEW ENGINE
// ====================================================

// Exclusions persistence helpers
function getExclusionStorageKey() {
    return `candour_report_exclusions_${state.activeClient || 'RVNL'}`;
}

function loadReportExclusions() {
    try {
        const stored = localStorage.getItem(getExclusionStorageKey());
        if (stored) {
            const arr = JSON.parse(stored);
            if (Array.isArray(arr)) {
                state.excludedReportTaskIds = new Set(arr);
                updateRestoreExclusionsButton();
                return;
            }
        }
    } catch (e) {
        console.error("Error loading report exclusions:", e);
    }
    state.excludedReportTaskIds = new Set();
    updateRestoreExclusionsButton();
}

function saveReportExclusions() {
    try {
        const arr = Array.from(state.excludedReportTaskIds || []);
        localStorage.setItem(getExclusionStorageKey(), JSON.stringify(arr));
    } catch (e) {
        console.error("Error saving report exclusions:", e);
    }
    updateRestoreExclusionsButton();
}

function clearReportExclusions() {
    if (state.excludedReportTaskIds) {
        state.excludedReportTaskIds.clear();
    }
    saveReportExclusions();
    generateReport(true);
}

function updateRestoreExclusionsButton() {
    const btn = document.getElementById("btn-restore-exclusions");
    const countBadge = document.getElementById("excluded-count-badge");
    const count = (state.excludedReportTaskIds && state.excludedReportTaskIds.size) ? state.excludedReportTaskIds.size : 0;
    if (btn) {
        if (count > 0) {
            btn.style.display = "inline-flex";
            if (countBadge) countBadge.textContent = count;
        } else {
            btn.style.display = "none";
        }
    }
}

function escapeReportHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function generateReport(keepExclusions = true) {
    if (keepExclusions !== true) {
        state.excludedReportTaskIds.clear();
        saveReportExclusions();
    } else {
        if (!state.excludedReportTaskIds || state.excludedReportTaskIds.size === 0) {
            loadReportExclusions();
        }
    }
    const periodType = document.getElementById("report-period-type").value;
    const selectedMonth = document.getElementById("report-month").value;
    const selectedWeek = document.getElementById("report-week") ? document.getElementById("report-week").value : "all";
    const dateFromEl = document.getElementById("report-date-from");
    const dateToEl = document.getElementById("report-date-to");
    const customFromDate = (periodType === "weekly" && dateFromEl) ? dateFromEl.value : "";
    const customToDate = (periodType === "weekly" && dateToEl) ? dateToEl.value : "";
    
    // Toggle RVNL Intro / Cover Page controls
    const rvnlToggleContainer = document.getElementById("rvnl-cover-toggle-container");
    const rvnlCoverPage = document.getElementById("report-rvnl-cover-page");
    const toggleRvnlCover = document.getElementById("toggle-rvnl-cover");
    const rvnlCoverTitle = document.getElementById("rvnl-cover-title");

    if (state.activeClient === "RVNL" && periodType === "monthly") {
        if (rvnlToggleContainer) rvnlToggleContainer.style.display = "inline-flex";
        if (rvnlCoverTitle) {
            rvnlCoverTitle.textContent = `${selectedMonth} - PR & SM Coverage Report`;
        }
        if (rvnlCoverPage) {
            if (toggleRvnlCover && toggleRvnlCover.checked) {
                rvnlCoverPage.style.display = "block";
            } else {
                rvnlCoverPage.style.display = "none";
            }
        }
    } else {
        if (rvnlToggleContainer) rvnlToggleContainer.style.display = "none";
        if (rvnlCoverPage) rvnlCoverPage.style.display = "none";
    }
    
    // Set client-specific default narrative text dynamically
    const editNarrativeEl = document.getElementById("edit-report-narrative");
    const narrativeTextEl = document.getElementById("report-narrative-text");
    if (editNarrativeEl && narrativeTextEl) {
        let defaultNarrative = "";
        if (state.activeClient === "BT Group") {
            defaultNarrative = `During this period, Candour Communications actively spearheaded social content strategies and creative asset development for BT Group. Social media accounts saw consistent growth driven by corporate updates, campaign assets, and community engagement.`;
        } else if (state.activeClient === "iCode") {
            defaultNarrative = `During this period, Candour Communications actively spearheaded educational campaigns and localized marketing strategies for iCode. Campaigns drove sign-ups and student engagements across Plano, Murphy, and Redmond centers.`;
        } else {
            const clientName = (state.activeClient === "Legrand" || state.activeClient === "LDCS") ? "Sanjay Motwani" : state.activeClient;
            defaultNarrative = `During this period, Candour Communications actively spearheaded media coverage, press communications, and social content strategies for ${clientName}. Social media accounts saw consistent growth driven by key event updates, corporate milestones, and brand announcements.`;
        }
        
        const currentVal = editNarrativeEl.value.trim();
        const isDefault = currentVal.includes("for RVNL") || currentVal.includes("for iCode") || currentVal.includes("for BT Group") || currentVal.includes("for Sanjay Motwani") || currentVal === "" || currentVal.startsWith("During this period, Candour Communications actively spearheaded media coverage, press communications");
        if (isDefault) {
            editNarrativeEl.value = defaultNarrative;
            narrativeTextEl.textContent = defaultNarrative;
        }
    }
    
    let selectedMonths = [];
    if ((state.activeClient === "Legrand" || state.activeClient === "LDCS") && periodType === "monthly") {
        const checkboxes = document.querySelectorAll(".report-month-chk:checked");
        checkboxes.forEach(chk => selectedMonths.push(chk.value));
    } else {
        selectedMonths.push(selectedMonth);
    }

    // Helper to calculate the next calendar month string
    function getNextMonthStr(monthStr) {
        const parts = monthStr.trim().split(/\s+/);
        if (parts.length !== 2) return "";
        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const monthIdx = monthNames.indexOf(parts[0]);
        let year = parseInt(parts[1], 10);
        if (monthIdx === -1 || isNaN(year)) return "";
        let nextMonthIdx = monthIdx + 1;
        if (nextMonthIdx > 11) {
            nextMonthIdx = 0;
            year += 1;
        }
        return `${monthNames[nextMonthIdx]} ${year}`;
    }

    let nextMonthStr = "";
    if ((state.activeClient === "Legrand" || state.activeClient === "LDCS") && periodType === "monthly" && selectedMonths.length > 0) {
        const sortedSelected = [...selectedMonths].sort((a, b) => getMonthValue(a) - getMonthValue(b));
        const latestMonth = sortedSelected[sortedSelected.length - 1];
        nextMonthStr = getNextMonthStr(latestMonth);
    }
    
    // Update Report Branding dynamically
    const reportTitle = document.getElementById("report-client-title");
    const reportSubtitle = document.getElementById("report-client-subtitle");
    const reportLogo = document.getElementById("report-client-logo");
    
    if (reportTitle) {
        reportTitle.textContent = getClientFullName(state.activeClient);
    }
    
    if (reportSubtitle) {
        if (isPROnlyClient(state.activeClient)) {
            reportSubtitle.textContent = "PR Coverage & Media Tracking Report";
        } else if (state.activeClient === "BT Group") {
            reportSubtitle.textContent = "Social Media & Creative Marketing Report";
        } else if (state.activeClient === "iCode") {
            reportSubtitle.textContent = "Social Media & Campaigns Report";
        } else {
            reportSubtitle.textContent = "PR, Social Media & Creative Marketing Report";
        }
    }
    
    if (reportLogo) {
        const isCompactLogo = (state.activeClient === "NIIT MTS" || state.activeClient === "BT Group");
        if (state.activeClient === "RVNL") {
            reportLogo.src = "inputs/RVNL logo.png";
            reportLogo.classList.remove("compact-logo");
            reportLogo.style.height = "44px";
            reportLogo.style.width = "auto";
        } else {
            reportLogo.src = getClientLogo(state.activeClient);
            if (isCompactLogo) {
                reportLogo.classList.add("compact-logo");
                reportLogo.style.height = "64px";
                reportLogo.style.width = "64px";
            } else {
                reportLogo.classList.remove("compact-logo");
                reportLogo.style.height = "46px";
                reportLogo.style.width = "auto";
            }
        }
    }

    // Filter database for items in selected month and active client
    let reportItems = state.tasks.filter(t => {
        const isClient = (t.client || "RVNL") === state.activeClient || 
            ((state.activeClient === "Legrand" || state.activeClient === "LDCS") && (t.client === "Legrand" || t.client === "LDCS"));
        if (!isClient) return false;
        
        if ((state.activeClient === "Legrand" || state.activeClient === "LDCS") && periodType === "monthly") {
            return selectedMonths.some(m => isTaskActiveInMonth(t, m));
        } else if (periodType === "weekly" && (selectedWeek === "custom" || selectedWeek === "today")) {
            if (customFromDate && customToDate) {
                return isTaskInDateRange(t, customFromDate, customToDate, selectedMonth);
            }
            return isTaskActiveInMonth(t, selectedMonth);
        } else {
            return isTaskActiveInMonth(t, selectedMonth);
        }
    });

    if (state.activeClient === "Legrand" || state.activeClient === "LDCS") {
        reportItems = reportItems.filter(t => t.type !== "Creative / Collateral");
    } else if (state.activeClient === "iCode") {
        reportItems = reportItems.filter(t => t.type === "Social Media");
    } else if (state.activeClient === "BT Group") {
        reportItems = reportItems.filter(t => t.type !== "PR Update");
    }

    // If monthly report is chosen, only keep closed/terminal deliverables (Published/Closed, Not used by client, Coverage did not appear, Missed opportunity)
    // For Legrand (LDCS), include WIP, Sent for internal approval, Sent to client, Sent to journalist, On hold, etc.
    if (periodType === "monthly") {
        if (state.activeClient === "Legrand" || state.activeClient === "LDCS") {
            reportItems = reportItems.filter(t => 
                t.status === "Published/Closed" || 
                t.status === "Not used by client" ||
                t.status === "Coverage did not appear" ||
                t.status === "Missed opportunity" ||
                t.status === "WIP" || 
                t.status === "Sent for internal approval" || 
                t.status === "Sent to client" ||
                t.status === "Client Approval Pending" ||
                t.status === "Sent to journalist" ||
                t.status === "On hold" ||
                t.status === "Pending coverage"
            );
        } else {
            reportItems = reportItems.filter(t => 
                t.status === "Published/Closed" || 
                t.status === "Not used by client" ||
                t.status === "Coverage did not appear" ||
                t.status === "Missed opportunity"
            );
        }
    }

    // If weekly report is chosen, filter by specific week or custom date range (include all statuses)
    if (periodType === "weekly") {
        if (selectedWeek === "custom" || selectedWeek === "today") {
            if (customFromDate && customToDate) {
                reportItems = reportItems.filter(t => isTaskInDateRange(t, customFromDate, customToDate, selectedMonth));
            }
        } else if (selectedWeek !== "all") {
            reportItems = reportItems.filter(t => {
                if (t.week === selectedWeek) return true;
                if (t.date) {
                    return getWeekFromDateStr(t.date) === selectedWeek;
                }
                return false;
            });
        }
    }

    // Sort report items: Published at the top, then WIP/planned items below
    reportItems.sort((a,b) => {
        if (state.activeClient === "Legrand" || state.activeClient === "LDCS") {
            const isPubA = a.status === "Published/Closed" ? 1 : 0;
            const isPubB = b.status === "Published/Closed" ? 1 : 0;
            if (isPubA !== isPubB) {
                return isPubB - isPubA; // Published (1) before WIP/planned (0)
            }
        }
        const dateA = a.date || "";
        const dateB = b.date || "";
        return dateA.localeCompare(dateB, undefined, {numeric: true});
    });

    // Populate Report Meta text
    let periodText = "";
    if (periodType === "weekly") {
        if (selectedWeek === "all") {
            periodText = `All of ${selectedMonth}`;
        } else if (selectedWeek === "today") {
            periodText = formatDisplayDateRange(customFromDate, customToDate, "Up to Today") || `Up to Today (${selectedMonth})`;
        } else if (selectedWeek === "custom") {
            periodText = formatDisplayDateRange(customFromDate, customToDate) || `Custom Range (${selectedMonth})`;
        } else {
            periodText = `${selectedWeek} of ${selectedMonth}`;
        }
    } else {
        if (state.activeClient === "Legrand" || state.activeClient === "LDCS") {
            if (selectedMonths.length === 0) {
                periodText = "No Months Selected";
            } else if (selectedMonths.length === 1) {
                periodText = `${selectedMonths[0]} Report`;
            } else if (selectedMonths.length === 2) {
                periodText = `${selectedMonths.join(" & ")} Report`;
            } else {
                periodText = `${selectedMonths.slice(0, -1).join(", ")}, & ${selectedMonths[selectedMonths.length - 1]} Report`;
            }
        } else {
            periodText = `${selectedMonth} Report`;
        }
    }
    document.getElementById("report-meta-period").textContent = periodText;

    // Filter into global report state items
    state.currentReportSmItems = reportItems.filter(t => t.type === "Social Media");
    state.currentReportPrItems = reportItems.filter(t => t.type === "PR Update");
    state.currentReportCreativeItems = reportItems.filter(t => t.type === "Creative / Collateral");
    state.currentReportDcItems = reportItems.filter(t => t.type === "Digital Campaigns");

    // Call actual renderer
    renderReportView();
    
    // Fetch and update Otterly analytics on report generation (uses local cache to save API calls)
    updateAeoGeoAnalytics(selectedMonth);
}

function renderReportView() {
    updateRestoreExclusionsButton();
    const periodType = document.getElementById("report-period-type") ? document.getElementById("report-period-type").value : "monthly";
    // Filter active items (excluding removed ones)
    const smItems = state.currentReportSmItems.filter(t => !state.excludedReportTaskIds.has(t.id));
    const prItems = state.currentReportPrItems.filter(t => !state.excludedReportTaskIds.has(t.id));
    const creativeItems = state.currentReportCreativeItems ? state.currentReportCreativeItems.filter(t => !state.excludedReportTaskIds.has(t.id)) : [];
    const dcItems = state.currentReportDcItems ? state.currentReportDcItems.filter(t => !state.excludedReportTaskIds.has(t.id)) : [];
    
    // Update stats counters on report
    const defaultStats = document.getElementById("report-stats-summary-default");
    const icodeStats = document.getElementById("report-stats-summary-icode");

    if (state.activeClient === "iCode") {
        if (defaultStats) defaultStats.classList.add("hidden");
        if (icodeStats) icodeStats.classList.remove("hidden");

        let organicCount = 0;
        let paidCount = 0;
        let planoCount = 0;
        let murphyCount = 0;
        let redmondCount = 0;

        [...smItems, ...prItems, ...creativeItems].forEach(t => {
            const campaignTypes = Array.isArray(t.campaignType) 
                ? t.campaignType 
                : (t.campaignType ? [t.campaignType] : []);
            
            if (campaignTypes.includes("Organic")) organicCount++;
            if (campaignTypes.includes("Paid")) paidCount++;

            const centers = t.centers || [];
            if (centers.includes("Plano")) planoCount++;
            if (centers.includes("Murphy")) murphyCount++;
            if (centers.includes("Redmond")) redmondCount++;
        });

        document.getElementById("rep-stat-icode-organic").textContent = organicCount;
        document.getElementById("rep-stat-icode-paid").textContent = paidCount;
        document.getElementById("rep-stat-icode-plano").textContent = planoCount;
        document.getElementById("rep-stat-icode-murphy").textContent = murphyCount;
        document.getElementById("rep-stat-icode-redmond").textContent = redmondCount;
    } else {
        if (defaultStats) defaultStats.classList.remove("hidden");
        if (icodeStats) icodeStats.classList.add("hidden");

        const smBox = document.getElementById("rep-stat-sm")?.closest('.summary-stat-box');
        const prBox = document.getElementById("rep-stat-pr")?.closest('.summary-stat-box');
        const prReleaseBox = document.getElementById("rep-stat-pr-releases")?.closest('.summary-stat-box');
        const prReleaseLabel = prReleaseBox ? prReleaseBox.querySelector(".box-lbl") : null;
        const collateralBox = document.getElementById("rep-stat-collateral-box");
        const secondaryRow = document.getElementById("report-stats-row-secondary");
        const firstRow = document.querySelector("#report-stats-summary-default .report-stats-row:first-child");
        
        const reportSecSocial = document.getElementById("report-sec-social");
        const reportSecPr = document.getElementById("report-sec-pr");
        const reportSecCreative = document.getElementById("report-sec-creative");
        const reportSecDigital = document.getElementById("report-sec-digital-campaigns");
        const creativeTitleEl = document.getElementById("report-sec-creative-title");
        const prTitleEl = document.getElementById("report-sec-pr-title");

        // Defaults resets
        if (smBox) smBox.style.display = "";
        if (prBox) prBox.style.display = "";
        if (prReleaseBox) prReleaseBox.style.display = "";
        if (collateralBox) collateralBox.style.display = "";
        if (secondaryRow) secondaryRow.style.display = "";
        if (reportSecSocial) reportSecSocial.style.display = "";
        if (reportSecCreative) reportSecCreative.style.display = "";
        if (reportSecDigital) reportSecDigital.style.display = "";
        if (reportSecPr) reportSecPr.style.display = "";
        
        if (isPROnlyClient(state.activeClient)) {
            // 1. Hide Social Media & Collateral boxes
            if (smBox) smBox.style.display = "none";
            if (collateralBox) collateralBox.style.display = "none";
            
            // 2. Move Press Coverage and Press Releases (labeled "PR Activities") to first row
            if (firstRow) {
                firstRow.classList.add("row-2col");
                if (prBox) firstRow.appendChild(prBox);
                if (prReleaseBox) firstRow.appendChild(prReleaseBox);
            }
            
            // 3. Hide secondary row
            if (secondaryRow) secondaryRow.style.display = "none";
            
            // 4. Hide unused sections
            if (reportSecSocial) reportSecSocial.style.display = "none";
            if (reportSecCreative) reportSecCreative.style.display = "none";
            if (reportSecDigital) reportSecDigital.style.display = "none";
            
            // 5. Update PR section title and text
            if (prTitleEl) {
                prTitleEl.innerHTML = `<i class="fa-solid fa-bullhorn"></i> 2. PR Activities & Media Coverage`;
            }
            if (prReleaseLabel) {
                prReleaseLabel.textContent = "PR Activities";
            }
            
            // 6. Populate statistics
            const totalPrPublications = getPRPublicationsCount([...smItems, ...prItems, ...creativeItems]);
            if (document.getElementById("rep-stat-pr")) document.getElementById("rep-stat-pr").textContent = totalPrPublications;
            if (document.getElementById("rep-stat-pr-releases")) document.getElementById("rep-stat-pr-releases").textContent = prItems.length;
            
        } else if (state.activeClient === "BT Group") {
            // 1. Hide PR stats boxes
            if (prBox) prBox.style.display = "none";
            if (prReleaseBox) prReleaseBox.style.display = "none";
            
            // 2. Move Collaterals next to Social Media
            if (firstRow) {
                firstRow.classList.add("row-2col");
                if (collateralBox) firstRow.appendChild(collateralBox);
            }
            
            // 3. Hide secondary row
            if (secondaryRow) secondaryRow.style.display = "none";
            
            // 4. Hide PR section & digital campaigns
            if (reportSecPr) reportSecPr.style.display = "none";
            if (reportSecDigital) reportSecDigital.style.display = "none";
            if (creativeTitleEl) creativeTitleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> 3. Creative Collaterals & Graphic Designs`;
            
            // 5. Populate statistics
            document.getElementById("rep-stat-sm").textContent = smItems.length;
            document.getElementById("rep-stat-collateral").textContent = creativeItems.length;
            
        } else if ((state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin" || state.activeClient === "Greenshine Solar") && periodType === "weekly") {
            // 1. Hide Press Coverage Items box (prBox)
            if (prBox) prBox.style.display = "none";
            
            // 2. Move Press Releases Issued & Collaterals next to Social Media
            if (firstRow) {
                firstRow.classList.remove("row-2col");
                if (prReleaseBox) firstRow.appendChild(prReleaseBox);
                if (collateralBox) firstRow.appendChild(collateralBox);
            }
            
            // 3. Hide secondary row
            if (secondaryRow) secondaryRow.style.display = "none";
            
            // 4. Hide digital campaigns
            if (reportSecDigital) reportSecDigital.style.display = "none";
            
            // 5. Populate statistics
            if (document.getElementById("rep-stat-pr")) document.getElementById("rep-stat-pr").textContent = 0;
            if (document.getElementById("rep-stat-pr-releases")) document.getElementById("rep-stat-pr-releases").textContent = prItems.length;
            document.getElementById("rep-stat-sm").textContent = smItems.length;
            document.getElementById("rep-stat-collateral").textContent = creativeItems.length;
            
            if (prReleaseLabel) {
                prReleaseLabel.textContent = "PR Activities";
            }
            if (prTitleEl) {
                prTitleEl.innerHTML = `<i class="fa-solid fa-bullhorn"></i> 3. Press Releases & Media Coverage`;
            }
            if (creativeTitleEl) {
                creativeTitleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> 4. Creative Collaterals & Graphic Designs`;
            }
        } else {
            // Restore default displays
            if (firstRow) {
                firstRow.classList.add("row-2col");
                if (smBox) firstRow.appendChild(smBox);
                if (prBox) firstRow.appendChild(prBox);
            }
            if (secondaryRow && prReleaseBox) secondaryRow.appendChild(prReleaseBox);
            if (secondaryRow && collateralBox) secondaryRow.appendChild(collateralBox);
            
            // Hide digital campaigns unless Green Shine Solar or digital campaigns exist
            if (state.activeClient !== "Greenshine Solar" && dcItems.length === 0) {
                if (reportSecDigital) reportSecDigital.style.display = "none";
            }
            
            if (creativeTitleEl) creativeTitleEl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> 4. Creative Collaterals & Graphic Designs`;
            
            if (state.activeClient === "Legrand" || state.activeClient === "LDCS" || state.activeClient === "Kompact AI") {
                if (collateralBox) collateralBox.style.display = "none";
                if (secondaryRow) secondaryRow.style.display = "none";
            }
            
            const totalPrPublications = getPRPublicationsCount([...smItems, ...prItems, ...creativeItems]);
            if (document.getElementById("rep-stat-pr")) document.getElementById("rep-stat-pr").textContent = totalPrPublications;
            if (document.getElementById("rep-stat-pr-releases")) document.getElementById("rep-stat-pr-releases").textContent = prItems.length;
            
            if (state.activeClient === "Legrand" || state.activeClient === "LDCS" || state.activeClient === "Kompact AI") {
                document.getElementById("rep-stat-sm").textContent = smItems.filter(t => t.status === "Published/Closed").length;
            } else {
                document.getElementById("rep-stat-sm").textContent = smItems.length;
            }
            document.getElementById("rep-stat-collateral").textContent = creativeItems.length;
            
            if (prReleaseLabel) {
                if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin" || state.activeClient === "Greenshine Solar") {
                    prReleaseLabel.textContent = "PR Activities";
                } else {
                    prReleaseLabel.textContent = "Press Releases Issued";
                }
            }
            if (prTitleEl) {
                if (state.activeClient === "Legrand" || state.activeClient === "LDCS" || state.activeClient === "Kompact AI") {
                    prTitleEl.innerHTML = `<i class="fa-solid fa-bullhorn"></i> 3. Media Coverage`;
                } else {
                    prTitleEl.innerHTML = `<i class="fa-solid fa-bullhorn"></i> 3. Press Releases & Media Coverage`;
                }
            }
        }
    }

    // RENDER SOCIAL MEDIA TABLE
    const smBody = document.getElementById("report-social-table-body");
    smBody.innerHTML = "";
    
    // Set dynamic headers based on periodType
    const smTable = document.querySelector("#report-sec-social table");
    if (smTable) {
        const smThead = smTable.querySelector("thead");
        if (smThead) {
            let platformHeader = "Platform";
            let platformWidth = "90px";
            if (state.activeClient === "iCode") {
                platformHeader = "Campaign Type";
                platformWidth = "120px";
            }
            smThead.innerHTML = `
                <tr>
                    <th style="width: 60px;">Sl.</th>
                    <th style="width: ${platformWidth};">${platformHeader}</th>
                    <th>Activity Details</th>
                    <th style="width: 140px;">Status / Date</th>
                    <th>Live Verification Link</th>
                </tr>
            `;
        }
    }
    
    if (smItems.length === 0) {
        document.getElementById("report-sec-social").classList.add("no-print");
        const colspanVal = 5;
        smBody.innerHTML = `<tr><td colspan="${colspanVal}" style="text-align:center; padding:15px; color:#6b7280;">No social media activities recorded in this timeframe.</td></tr>`;
    } else {
        document.getElementById("report-sec-social").classList.remove("no-print");
        smItems.forEach((task, idx) => {
            const tr = document.createElement("tr");
            tr.setAttribute("draggable", "true");
            tr.setAttribute("data-id", task.id);
            tr.classList.add("draggable-row");
            
            let verificationLink = task.status || "Published";
            if (verificationLink === "Sent for internal approval") {
                verificationLink = "WIP";
            }
            if ((state.activeClient === "Legrand" || state.activeClient === "Kompact AI" || state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin" || state.activeClient === "Greenshine Solar") && task.status !== "Published/Closed") {
                verificationLink = "WIP";
            }
            if (task.liveLink && task.liveLink.startsWith("http")) {
                let btnLabel = "View Post";
                const subTypeLower = (task.subType || "").toLowerCase();
                const platformLower = (task.platform || "").toLowerCase();
                if (subTypeLower.includes("youtube") || platformLower.includes("youtube") || subTypeLower.includes("video")) {
                    btnLabel = "View Video";
                }
                verificationLink = `
                    <a href="${task.liveLink}" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; background: rgba(59, 130, 246, 0.1); color: #2563eb; border: 1px solid rgba(59, 130, 246, 0.25); padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; text-decoration: none; white-space: nowrap;">
                        <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 10px;"></i> ${btnLabel}
                    </a>
                `;
            } else if (task.liveLink) {
                verificationLink = task.liveLink;
            }
            
            // Format status badge or date
            let timelineDisplay = task.date ? standardizeDateString(task.date) : (task.week || 'Published');
            
            let statusClass = "status-published";
            if (task.status === "WIP") statusClass = "status-wip";
            if (task.status === "Sent for internal approval") statusClass = "status-review";
            if (task.status === "Sent to client" || task.status === "Client Approval Pending") statusClass = "status-approval";
            if (task.status === "Not used by client") statusClass = "status-missed";

            let statusOptionsHtml = "";
            const availableStatuses = ["WIP", "Sent for internal approval", "Sent to client", "Client Approval Pending", "Published/Closed", "Not used by client"];
            availableStatuses.forEach(st => {
                statusOptionsHtml += `<option value="${st}" ${task.status === st ? 'selected' : ''} style="background: #1e293b; color: #f8fafc;">${st}</option>`;
            });

            const screenStatusSelect = `
                <div class="no-print" style="display: flex; flex-direction: column; gap: 4px; align-items: flex-start;">
                    <select class="report-status-select status-pill ${statusClass}" data-id="${task.id}" style="font-size:10px; padding:3px 8px; border:none; outline:none; font-weight:600; cursor:pointer; background:inherit; color:inherit; appearance: auto;">
                        ${statusOptionsHtml}
                    </select>
                    ${task.status === "Published/Closed" && task.date ? `<span style="font-size: 10px; color: var(--text-muted); font-weight: 500;"><i class="fa-regular fa-calendar-days"></i> ${standardizeDateString(task.date)}</span>` : ''}
                </div>
            `;

            let printStatusHtml = "";
            let displayStatus = task.status;
            if (displayStatus === "Sent for internal approval") {
                displayStatus = "WIP";
            }
            if (task.status !== "Published/Closed") {
                let statusText = displayStatus;
                if (state.activeClient === "Legrand" || state.activeClient === "Kompact AI") {
                    if (task.status === "Client Approval Pending") {
                        statusText = "Client Approval Pending";
                    } else {
                        statusText = "WIP";
                    }
                }
                printStatusHtml = `<span class="status-pill ${statusClass} only-print" style="font-size:10px; padding:3px 8px;">${statusText}</span>`;
            } else {
                printStatusHtml = `<span class="only-print">${timelineDisplay}</span>`;
            }

            let screenStatusHtml = "";
            if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
                const screenText = task.status === "Published/Closed" ? timelineDisplay : displayStatus;
                screenStatusHtml = `
                    <div class="no-print">
                        <span class="status-pill ${statusClass}" style="font-size:10px; padding:3px 8px;">${screenText}</span>
                    </div>
                `;
            } else {
                screenStatusHtml = screenStatusSelect;
            }

            timelineDisplay = `${screenStatusHtml}${printStatusHtml}`;

            // Inline Thumbnail block beside or below the title
            let reportThumbnailHtml = "";
            if (task.image) {
                reportThumbnailHtml = `
                    <div class="report-item-thumbnail">
                        <img src="${task.image}" alt="thumbnail">
                    </div>
                `;
            }

            const noPrintButtons = `
                <div class="no-print" style="margin-top: 8px; display: flex; gap: 6px; align-items: center;">
                     <button class="btn btn-secondary btn-sm btn-add-report-clipping" data-id="${task.id}" style="font-size: 10px; padding: 2px 8px; height: 24px;">
                         <i class="fa-solid fa-plus"></i> Add Thumbnail
                     </button>
                </div>
            `;

            let wipReportDetails = "";
            if (state.activeClient !== "Legrand" && state.activeClient !== "LDCS" && state.activeClient !== "Kompact AI" && periodType !== "weekly") {
                if ((task.status === "WIP" || task.status === "Sent for internal approval") && (task.wipWho || task.wipWhy)) {
                    wipReportDetails = `<div style="font-size: 11px; color: var(--accent-amber); margin-top: 4px; display: flex; flex-direction: column; gap: 2px;">
                        ${task.wipWho ? `<span><strong>Pending with:</strong> ${task.wipWho}</span>` : ''}
                        ${task.wipWhy ? `<span><strong>Status/Delay:</strong> ${task.wipWhy}</span>` : ''}
                    </div>`;
                }
            }

            const showRemarks = false;
            const activityDetailsHtml = reportThumbnailHtml
                ? `<div class="report-item-flex">
                     ${reportThumbnailHtml}
                     <div class="report-item-details">
                          <button class="no-print report-exclude-btn" data-id="${task.id}" style="float: right; background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 2px 6px; font-size: 14px;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                          <strong class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly">${escapeReportHtml(task.title || '')}</strong>
                          ${showRemarks ? '<br><span style="font-size:11px;color:#4b5563;">' + task.remarks + '</span>' : ''}
                          ${wipReportDetails}
                      </div>
                    </div>`
                : `<div class="report-item-details">
                     <button class="no-print report-exclude-btn" data-id="${task.id}" style="float: right; background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 2px 6px; font-size: 14px;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                     <strong class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly">${escapeReportHtml(task.title || '')}</strong>
                     ${showRemarks ? '<br><span style="font-size:11px;color:#4b5563;">' + task.remarks + '</span>' : ''}
                     ${wipReportDetails}
                     ${noPrintButtons}
                   </div>`;

            let platformColHtml = `<i class="fa-solid fa-share-nodes" style="color:#3b82f6;"></i> All Platforms`;
            if (state.activeClient === "Legrand" || state.activeClient === "LDCS") {
                platformColHtml = `<i class="fa-brands fa-linkedin" style="color:#0a66c2;"></i> LinkedIn`;
            } else if (state.activeClient === "iCode" || task.client === "iCode") {
                const campaignTypes = Array.isArray(task.campaignType) 
                    ? task.campaignType 
                    : (task.campaignType ? [task.campaignType] : ["Organic"]);
                
                const parts = [];
                if (campaignTypes.includes("Organic")) {
                    parts.push(`<span style="color:var(--accent-blue); font-weight: 600;"><i class="fa-solid fa-seedling"></i> Organic Campaign</span>`);
                }
                if (campaignTypes.includes("Paid")) {
                    parts.push(`<span style="color:var(--accent-red); font-weight: 600;"><i class="fa-solid fa-coins"></i> Paid Campaign</span>`);
                }
                if (parts.length === 0) {
                    parts.push(`<span style="color:var(--accent-blue); font-weight: 600;"><i class="fa-solid fa-seedling"></i> Organic Campaign</span>`);
                }
                
                const centers = task.centers || [];
                const centersHtml = centers.length > 0
                    ? `<div style="font-size: 10px; color: var(--text-secondary); margin-top: 4px; font-weight: 600;"><i class="fa-solid fa-location-dot" style="color: var(--accent-purple);"></i> Centers: ${centers.join(", ")}</div>`
                    : `<div style="font-size: 10px; color: var(--text-muted); margin-top: 4px; font-weight: 500;"><i class="fa-solid fa-location-dot"></i> No centers</div>`;

                platformColHtml = `<div style="display: flex; flex-direction: column; gap: 4px;">
                    ${parts.join("")}
                    ${centersHtml}
                </div>`;
            }

            tr.innerHTML = `
                <td style="text-align:center; vertical-align: middle;">
                    <span class="no-print drag-handle" style="cursor: grab; margin-right: 6px; color: var(--text-muted); display: inline-flex; align-items: center;"><i class="fa-solid fa-bars"></i></span>
                    <span>${idx + 1}</span>
                </td>
                <td class="platform-name">${platformColHtml}</td>
                <td>${activityDetailsHtml}</td>
                <td>${timelineDisplay}</td>
                <td>${verificationLink}</td>
            `;
            smBody.appendChild(tr);
        });
    }

    // RENDER PR UPDATE SECTION
    const prSec = document.getElementById("report-sec-pr");
    if (prSec) {
        if (state.activeClient === "iCode") {
            prSec.style.display = "none";
        } else {
            prSec.style.display = "";
            
            // Get or create the new list container
            let listContainer = prSec.querySelector(".report-pr-list-container");
            const tableResponsive = prSec.querySelector(".table-responsive");
            
            if (!listContainer) {
                listContainer = document.createElement("div");
                listContainer.className = "report-pr-list-container";
                prSec.appendChild(listContainer);
            }
            
            if (tableResponsive) {
                tableResponsive.style.display = "none"; // Hide the old table layout completely
            }
            listContainer.style.display = "block";
            listContainer.innerHTML = "";

            if (prItems.length === 0) {
                prSec.classList.add("no-print");
                listContainer.innerHTML = `<div style="text-align:center; padding:20px; color:#6b7280; border:1px solid var(--border-color); border-radius:8px;">No PR media coverage items recorded.</div>`;
            } else {
                prSec.classList.remove("no-print");
                prItems.forEach((task, idx) => {
                    const itemDiv = document.createElement("div");
                    itemDiv.className = "report-pr-group draggable-pr-card";
                    itemDiv.setAttribute("draggable", "true");
                    itemDiv.setAttribute("data-id", task.id);
                    itemDiv.style.marginBottom = "25px";
                    itemDiv.style.border = "1.5px solid #1e293b";
                    itemDiv.style.borderRadius = "8px";
                    itemDiv.style.overflow = "hidden";
                    itemDiv.style.backgroundColor = "var(--bg-secondary)";
                    
                    // Group Header (Announcements / Topic Title)
                    const isWipTask = task.status !== "Published/Closed";
                    const list = task.publicationsList || [];
                    const hasPublications = task.status === "Published/Closed" && (list.length > 0 || task.publication || task.image || task.liveLink);
                    
                    let statusClass = "status-published";
                    if (task.status === "WIP") statusClass = "status-wip";
                    if (task.status === "Sent for internal approval") statusClass = "status-review";
                    if (task.status === "Sent to client" || task.status === "Client Approval Pending") statusClass = "status-approval";
                    if (task.status === "Sent to journalist") statusClass = "status-review";
                    if (task.status === "On hold") statusClass = "status-hold";
                    if (task.status === "Not used by client" || task.status === "Coverage did not appear") statusClass = "status-missed";
                    if (task.status === "Pending coverage") statusClass = "status-wip";

                    let statusOptionsHtml = "";
                    const prStatuses = ["WIP", "Sent for internal approval", "Sent to client", "Client Approval Pending", "Sent to journalist", "On hold", "Published/Closed", "Not used by client", "Coverage did not appear", "Pending coverage"];
                    prStatuses.forEach(st => {
                        statusOptionsHtml += `<option value="${st}" ${task.status === st ? 'selected' : ''} style="background: #1e293b; color: #f8fafc;">${st}</option>`;
                    });

                    const screenStatusSelect = `
                        <div class="no-print" style="margin-left: 8px; display: inline-block;">
                            <select class="report-status-select status-pill ${statusClass}" data-id="${task.id}" style="font-size:10px; padding:3px 8px; border:none; outline:none; font-weight:600; cursor:pointer; background:inherit; color:inherit;">
                                ${statusOptionsHtml}
                            </select>
                        </div>
                    `;

                    let displayStatus = task.status;
                    if (displayStatus === "Sent for internal approval") {
                        displayStatus = "WIP";
                    }

                    const showStatusBadge = isWipTask || !hasPublications;
                    const printStatusHtml = showStatusBadge 
                        ? `<span class="status-pill ${statusClass} only-print" style="font-size: 10px; padding: 3px 8px; margin-left: 8px;">${displayStatus}</span>`
                        : "";

                    let screenStatusHtml = "";
                    if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
                        screenStatusHtml = showStatusBadge 
                            ? `<span class="status-pill ${statusClass} no-print" style="font-size: 10px; padding: 3px 8px; margin-left: 8px;">${displayStatus}</span>`
                            : "";
                    } else {
                        screenStatusHtml = screenStatusSelect;
                    }

                    const wipBadge = `${screenStatusHtml}${printStatusHtml}`;

                    const headerBorder = hasPublications ? "1.5px solid #1e293b" : "none";
                    const headerHtml = `
                        <div style="background: var(--bg-primary); border-bottom: ${headerBorder}; padding: 12px 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                            <div style="display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0;">
                                <span class="no-print drag-handle-pr" style="cursor: grab; color: var(--text-muted); display: inline-flex; align-items: center; flex-shrink: 0;"><i class="fa-solid fa-bars"></i></span>
                                <span style="background: rgba(59, 130, 246, 0.1); color: var(--accent-blue); font-size: 11px; font-weight: 700; padding: 4px 8px; border-radius: 4px; text-transform: uppercase; letter-spacing: 0.5px; flex-shrink: 0;">${task.subType || 'Press Release'}</span>
                                <h4 class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly" style="margin: 0; font-size: 14px; font-weight: 700; color: var(--text-primary); line-height: 1.4; word-break: break-word;">
                                    ${escapeReportHtml(task.title || '')}
                                </h4>
                            </div>
                            <div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0;">
                                ${wipBadge}
                                ${(task.completionDate || task.date) ? `
                                <div style="font-size: 11px; color: var(--text-muted); font-weight: 600; display: flex; align-items: center; gap: 4px; background: var(--bg-secondary); padding: 4px 8px; border-radius: 4px; border: 1px solid #475569; white-space: nowrap;">
                                    <i class="fa-regular fa-calendar-days"></i> ${standardizeDateString(task.completionDate || task.date)}
                                </div>` : ''}
                                <button class="no-print report-exclude-btn-pr" data-id="${task.id}" style="background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 4px; font-size: 16px; display: flex; align-items: center; justify-content: center;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                            </div>
                        </div>
                    `;
                    
                    // Publications Grid
                    let publicationsHtml = "";
                    
                    if (task.status === "Published/Closed") {
                        const isRvnlWeekly = (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") && periodType === "weekly";
                        if (list.length > 0) {
                            publicationsHtml = `<div class="report-pub-grid" style="display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; padding: 14px; box-sizing: border-box;">`;
                            list.forEach((pub, pubIdx) => {
                                let imageHtml = "";
                                if (pub.image) {
                                    if (isRvnlWeekly) {
                                        imageHtml = `
                                        <div style="width: 150px; height: 95px; border-radius: 6px; border: 1px solid #475569; overflow: hidden; flex-shrink: 0; background: #fafafa;">
                                            <img src="${pub.image}" draggable="false" style="width: 100%; height: 100%; object-fit: contain; border:none;">
                                        </div>`;
                                    } else {
                                        imageHtml = `
                                        <div style="width: 150px; height: 95px; border-radius: 6px; border: 1px solid #475569; overflow: hidden; flex-shrink: 0; background: #fafafa; cursor: pointer;">
                                            <a href="${pub.link || '#'}" target="_blank" draggable="false" style="display:block; width:100%; height:100%;"><img src="${pub.image}" draggable="false" style="width: 100%; height: 100%; object-fit: contain; border:none;"></a>
                                        </div>`;
                                    }
                                } else {
                                    imageHtml = `<div style="width: 150px; height: 95px; border-radius: 6px; border: 1px solid #475569; background: rgba(255,255,255,0.03); flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: var(--text-muted);"><i class="fa-solid fa-image" style="font-size: 24px;"></i></div>`;
                                }

                                const linkButtonHtml = (pub.link && !isRvnlWeekly) ? `
                                                <a href="${pub.link}" target="_blank" draggable="false" style="display: inline-flex; align-items: center; gap: 6px; background: rgba(59, 130, 246, 0.1); color: #2563eb; border: 1px solid rgba(59, 130, 246, 0.25); padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; text-decoration: none; white-space: nowrap; margin-top: 4px; width: fit-content;">
                                                    <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 10px;"></i> View Article
                                                </a>` : '';

                                publicationsHtml += `
                                    <div class="report-pub-coverage-card draggable-pub-card" 
                                         draggable="false" 
                                         data-task-id="${task.id}" 
                                         data-pub-idx="${pubIdx}" 
                                         style="background: var(--bg-secondary); border: 1px solid #475569; border-radius: 8px; padding: 12px; box-sizing: border-box; display: flex; gap: 14px; align-items: flex-start; cursor: grab;">
                                        ${imageHtml}
                                        <div style="display: flex; flex-direction: column; gap: 6px; justify-content: center; padding-top: 4px; flex-grow: 1; min-width: 0;">
                                            <div style="font-weight: 700; font-size: 13px; color: var(--text-primary); display: flex; align-items: flex-start; gap: 6px; line-height: 1.3;">
                                                <span class="no-print drag-handle-pub" style="cursor: grab; color: var(--text-muted); display: inline-flex; align-items: center; margin-right: 4px; margin-top: 1px;"><i class="fa-solid fa-bars"></i></span>
                                                <span style="word-break: break-word;">${pub.name || 'Unnamed Pub'}</span>
                                            </div>
                                            ${pub.date ? `<div style="font-size: 11px; color: var(--text-muted); font-weight: 500; display: flex; align-items: center; gap: 4px;"><i class="fa-regular fa-calendar" style="font-size: 10px;"></i>${standardizeDateString(pub.date)}</div>` : ''}
                                            ${linkButtonHtml}
                                        </div>
                                    </div>
                                `;
                            });
                            publicationsHtml += `</div>`;
                        } else if (task.publication || task.image || task.liveLink) {
                            // Fallback for old tasks that might only have task.image and task.publication
                            let imageBlock = "";
                            if (task.image) {
                                if (isRvnlWeekly) {
                                    imageBlock = `
                                    <div style="width: 220px; height: 140px; border-radius: 6px; border: 1px solid #475569; overflow: hidden; flex-shrink: 0; background: #fafafa;">
                                        <img src="${task.image}" style="width: 100%; height: 100%; object-fit: contain; border:none;">
                                    </div>`;
                                } else {
                                    imageBlock = `
                                    <div style="width: 220px; height: 140px; border-radius: 6px; border: 1px solid #475569; overflow: hidden; flex-shrink: 0; background: #fafafa; cursor: pointer;">
                                        ${task.liveLink ? `<a href="${task.liveLink}" target="_blank" style="display:block; width:100%; height:100%;"><img src="${task.image}" style="width: 100%; height: 100%; object-fit: contain; border:none;"></a>` : `<img src="${task.image}" style="width: 100%; height: 100%; object-fit: contain;" onclick="viewImageInNewWindow('${task.image}')">`}
                                    </div>`;
                                }
                            }
                            
                            const linkButtonHtml = (task.liveLink && !isRvnlWeekly) ? `
                                                        <a href="${task.liveLink}" target="_blank" style="display: inline-flex; align-items: center; gap: 6px; background: rgba(59, 130, 246, 0.1); color: #2563eb; border: 1px solid rgba(59, 130, 246, 0.25); padding: 5px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; text-decoration: none; white-space: nowrap; margin-top: 6px; width: fit-content;">
                                                            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 10px;"></i> View Article
                                                        </a>` : '';

                            publicationsHtml = `
                                <table style="width: 100%; border-collapse: collapse; background: transparent; border: none;">
                                    <tr>
                                        <td style="padding: 16px; vertical-align: top; box-sizing: border-box;">
                                            <div style="display: flex; gap: 16px; align-items: flex-start;">
                                                ${imageBlock}
                                                <div style="display: flex; flex-direction: column; gap: 6px; justify-content: center; padding-top: 4px; min-width: 0;">
                                                    <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">${task.publication || 'Mainlines & Financials'}</div>
                                                    ${linkButtonHtml}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                            `;
                        }
                    }
                    
                    itemDiv.innerHTML = headerHtml + publicationsHtml;
                    listContainer.appendChild(itemDiv);
                });
            }
        }
    }

    // RENDER CREATIVE COLLATERALS TABLE
    const creativeBody = document.getElementById("report-creative-table-body");
    const creativeSec = document.getElementById("report-sec-creative");
    if (creativeBody && creativeSec) {
        creativeBody.innerHTML = "";

        if (state.activeClient === "Legrand" || state.activeClient === "LDCS" || state.activeClient === "iCode" || state.activeClient === "Kompact AI" || isPROnlyClient(state.activeClient)) {
            creativeSec.style.display = "none";
        } else {
            creativeSec.style.display = "";
            if (creativeItems.length === 0) {
                creativeSec.classList.add("no-print");
                creativeBody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:15px; color:#6b7280;">No creative collaterals recorded.</td></tr>`;
            } else {
                creativeSec.classList.remove("no-print");
                creativeItems.forEach((task, idx) => {
                    const tr = document.createElement("tr");
                
                    // Format status badge or remarks
                    let statusClass = "status-published";
                    if (task.status === "WIP") statusClass = "status-wip";
                    if (task.status === "Sent for internal approval") statusClass = "status-review";
                    if (task.status === "Sent to client" || task.status === "Client Approval Pending") statusClass = "status-approval";
                    if (task.status === "Not used by client") statusClass = "status-missed";
                    
                    let statusOptionsHtml = "";
                    const availableStatuses = ["WIP", "Sent for internal approval", "Sent to client", "Client Approval Pending", "Published/Closed", "Not used by client"];
                    availableStatuses.forEach(st => {
                        statusOptionsHtml += `<option value="${st}" ${task.status === st ? 'selected' : ''} style="background: #1e293b; color: #f8fafc;">${st}</option>`;
                    });
                    
                    const screenStatusSelect = `
                        <div class="no-print">
                            <select class="report-status-select status-pill ${statusClass}" data-id="${task.id}" style="font-size:10px; padding:3px 8px; border:none; outline:none; font-weight:600; cursor:pointer; background:inherit; color:inherit;">
                                ${statusOptionsHtml}
                            </select>
                        </div>
                    `;
                    
                    let displayStatus = task.status || 'Published/Closed';
                    if (displayStatus === "Sent for internal approval") {
                        displayStatus = "WIP";
                    }
                    const printStatusHtml = `<span class="status-pill ${statusClass} only-print" style="font-size:10px; padding:3px 8px; display: inline-block;">${displayStatus}</span>`;
                    
                    let screenStatusHtml = "";
                    if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
                        screenStatusHtml = `
                            <div class="no-print">
                                <span class="status-pill ${statusClass}" style="font-size:10px; padding:3px 8px;">${displayStatus}</span>
                            </div>
                        `;
                    } else {
                        screenStatusHtml = screenStatusSelect;
                    }

                    let statusBadge = `${screenStatusHtml}${printStatusHtml}`;
                    if (periodType !== "weekly" && (task.status === "WIP" || task.status === "Sent for internal approval") && (task.wipWho || task.wipWhy)) {
                        statusBadge += `<div style="font-size: 11px; color: var(--accent-amber); margin-top: 4px; line-height: 1.3;">
                            ${task.wipWho ? `<div><strong>Pending with:</strong> ${task.wipWho}</div>` : ''}
                            ${task.wipWhy ? `<div><strong>Status/Delay:</strong> ${task.wipWhy}</div>` : ''}
                        </div>`;
                    }

                    // Inline Thumbnail block beside or below the title
                    let reportThumbnailHtml = "";
                    if (task.image) {
                        reportThumbnailHtml = `
                            <div class="report-item-thumbnail">
                                <img src="${task.image}" alt="thumbnail">
                            </div>
                        `;
                    }

                    const noPrintButtons = `
                        <div class="no-print" style="margin-top: 8px; display: flex; gap: 6px; align-items: center;">
                             <button class="btn btn-secondary btn-sm btn-add-report-clipping" data-id="${task.id}" style="font-size: 10px; padding: 2px 8px; height: 24px;">
                                 <i class="fa-solid fa-plus"></i> Add Thumbnail
                             </button>
                        </div>
                    `;

                    const titleAndImageHtml = reportThumbnailHtml
                        ? `<div class="report-item-flex">
                             ${reportThumbnailHtml}
                             <div class="report-item-details">
                                 <button class="no-print report-exclude-btn" data-id="${task.id}" style="float: right; background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 2px 6px; font-size: 14px;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                                 <strong class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly">${escapeReportHtml(task.title || '')}</strong>
                             </div>
                           </div>`
                        : `<div class="report-item-details">
                             <button class="no-print report-exclude-btn" data-id="${task.id}" style="float: right; background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 2px 6px; font-size: 14px;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                             <strong class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly">${escapeReportHtml(task.title || '')}</strong>
                             ${noPrintButtons}
                           </div>`;

                    let displaySubType = task.subType || 'Design';
                    if (displaySubType === "Magazine Ad") displaySubType = "Print Ad";
                    const isGreenshine = (state.activeClient === "Greenshine Solar" || task.client === "Greenshine Solar");
                    if (displaySubType === "Other" || displaySubType === "Other / Misc" || displaySubType === "Document") {
                        displaySubType = isGreenshine ? "BTL Activity" : "Document";
                    }
                    tr.innerHTML = `
                        <td style="text-align:center;">${idx + 1}</td>
                        <td style="font-weight:600;">${displaySubType}</td>
                        <td>${titleAndImageHtml}</td>
                        <td>${statusBadge}</td>
                    `;
                    creativeBody.appendChild(tr);
                });
            }
        }
    }

    // RENDER DIGITAL CAMPAIGNS TABLE
    const dcBody = document.getElementById("report-digital-campaigns-table-body");
    const dcSec = document.getElementById("report-sec-digital-campaigns");
    if (dcBody && dcSec) {
        dcBody.innerHTML = "";
        if (state.activeClient !== "Greenshine Solar" && dcItems.length === 0) {
            dcSec.style.display = "none";
        } else {
            dcSec.style.display = "";
            if (dcItems.length === 0) {
                dcSec.classList.add("no-print");
                dcBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:15px; color:#6b7280;">No digital campaigns recorded.</td></tr>`;
            } else {
                dcSec.classList.remove("no-print");
                dcItems.forEach((task, idx) => {
                    const tr = document.createElement("tr");
                    tr.setAttribute("draggable", "true");
                    tr.setAttribute("data-id", task.id);
                    tr.classList.add("draggable-row");

                    const campaignTypes = Array.isArray(task.campaignType) 
                        ? task.campaignType 
                        : (task.campaignType ? [task.campaignType] : []);
                    const campaignTypeLabel = campaignTypes.join(" & ") || "Campaign";

                    const platformsHtml = task.platforms && task.platforms.length > 0 
                        ? task.platforms.join(", ") 
                        : "N/A";

                    // Format status badge or remarks (matching Creative Collaterals)
                    let statusClass = "status-published";
                    if (task.status === "WIP") statusClass = "status-wip";
                    if (task.status === "Sent for internal approval") statusClass = "status-review";
                    if (task.status === "Sent to client" || task.status === "Client Approval Pending") statusClass = "status-approval";
                    if (task.status === "Not used by client") statusClass = "status-missed";
                    
                    let statusOptionsHtml = "";
                    const availableStatuses = ["WIP", "Sent for internal approval", "Sent to client", "Client Approval Pending", "Published/Closed", "Not used by client"];
                    availableStatuses.forEach(st => {
                        statusOptionsHtml += `<option value="${st}" ${task.status === st ? 'selected' : ''} style="background: #1e293b; color: #f8fafc;">${st}</option>`;
                    });
                    
                    const screenStatusSelect = `
                        <div class="no-print">
                            <select class="report-status-select status-pill ${statusClass}" data-id="${task.id}" style="font-size:10px; padding:3px 8px; border:none; outline:none; font-weight:600; cursor:pointer; background:inherit; color:inherit;">
                                ${statusOptionsHtml}
                            </select>
                        </div>
                    `;
                    
                    let displayStatus = task.status || 'Published/Closed';
                    if (displayStatus === "Sent for internal approval") {
                        displayStatus = "WIP";
                    }
                    const printStatusHtml = `<span class="status-pill ${statusClass} only-print" style="font-size:10px; padding:3px 8px; display: inline-block;">${displayStatus}</span>`;
                    
                    let screenStatusHtml = "";
                    if (state.activeClient === "RVNL" || state.activeClient === "Dynpro" || state.activeClient === "8th Sin") {
                        screenStatusHtml = `
                            <div class="no-print">
                                <span class="status-pill ${statusClass}" style="font-size:10px; padding:3px 8px;">${displayStatus}</span>
                            </div>
                        `;
                    } else {
                        screenStatusHtml = screenStatusSelect;
                    }

                    let statusBadge = `${screenStatusHtml}${printStatusHtml}`;
                    if (periodType !== "weekly" && (task.status === "WIP" || task.status === "Sent for internal approval") && (task.wipWho || task.wipWhy)) {
                        statusBadge += `<div style="font-size: 11px; color: var(--accent-amber); margin-top: 4px; line-height: 1.3;">
                            ${task.wipWho ? `<div><strong>Pending with:</strong> ${task.wipWho}</div>` : ''}
                            ${task.wipWhy ? `<div><strong>Status/Delay:</strong> ${task.wipWhy}</div>` : ''}
                        </div>`;
                    }

                    let reportThumbnailHtml = "";
                    if (task.image) {
                        reportThumbnailHtml = `
                            <div class="report-item-thumbnail">
                                <img src="${task.image}" alt="thumbnail">
                            </div>
                        `;
                    }

                    const noPrintButtons = `
                        <div class="no-print" style="margin-top: 8px; display: flex; gap: 6px; align-items: center;">
                             <button class="btn btn-secondary btn-sm btn-add-report-clipping" data-id="${task.id}" style="font-size: 10px; padding: 2px 8px; height: 24px;">
                                 <i class="fa-solid fa-plus"></i> Add Thumbnail
                             </button>
                        </div>
                    `;

                    const titleAndImageHtml = reportThumbnailHtml
                        ? `<div class="report-item-flex">
                             ${reportThumbnailHtml}
                             <div class="report-item-details">
                                 <button class="no-print report-exclude-btn" data-id="${task.id}" style="float: right; background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 2px 6px; font-size: 14px;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                                 <strong class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly">${escapeReportHtml(task.title || '')}</strong>
                             </div>
                           </div>`
                        : `<div class="report-item-details">
                             <button class="no-print report-exclude-btn" data-id="${task.id}" style="float: right; background: none; border: none; color: var(--accent-red); cursor: pointer; padding: 2px 6px; font-size: 14px;" title="Exclude from Report"><i class="fa-solid fa-xmark"></i></button>
                             <strong class="report-task-title-editable" contenteditable="true" data-id="${task.id}" spellcheck="false" title="Click to edit task title directly">${escapeReportHtml(task.title || '')}</strong>
                             ${noPrintButtons}
                           </div>`;

                    tr.innerHTML = `
                        <td style="text-align:center;">${idx + 1}</td>
                        <td style="font-weight:600; text-align:center;">${campaignTypeLabel}</td>
                        <td>${titleAndImageHtml}</td>
                        <td style="text-align:center;">${platformsHtml}</td>
                        <td style="text-align:center;">${statusBadge}</td>
                    `;
                    dcBody.appendChild(tr);
                });
            }
        }
    }

    // Attach click listeners to all add thumbnail and autopull buttons globally
    document.querySelectorAll(".btn-add-report-clipping").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            state.currentUploadTaskId = btn.getAttribute("data-id");
            document.getElementById("report-clipping-upload").click();
        });
    });

    // Sync narrative text display to editor textarea
    const narrativeTextEl = document.getElementById("report-narrative-text");
    const editNarrativeEl = document.getElementById("edit-report-narrative");
    if (editNarrativeEl && narrativeTextEl) {
        narrativeTextEl.textContent = editNarrativeEl.value;
    }

    // Toggle AI narrative generator visibility based on key presence
    const geminiKey = localStorage.getItem("rvnl_gemini_key");
    const aiNarrativeBtn = document.getElementById("btn-generate-narrative-ai");
    if (aiNarrativeBtn) {
        aiNarrativeBtn.style.display = geminiKey ? "inline-flex" : "none";
    }

    // Wire up exclude buttons for Social Media and Creative sections
    document.querySelectorAll(".report-exclude-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            state.excludedReportTaskIds.add(id);
            saveReportExclusions();
            renderReportView();
        });
    });

    // Wire up exclude buttons for PR items
    document.querySelectorAll(".report-exclude-btn-pr").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            state.excludedReportTaskIds.add(id);
            saveReportExclusions();
            renderReportView();
        });
    });

    // Drag and Drop for Social Media table rows
    let dragSrcRow = null;
    smBody.querySelectorAll("tr.draggable-row").forEach(row => {
        row.addEventListener("dragstart", (e) => {
            if (e.target && (e.target.classList.contains("report-task-title-editable") || e.target.closest(".report-task-title-editable"))) {
                e.preventDefault();
                return;
            }
            dragSrcRow = row;
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", row.getAttribute("data-id"));
            row.style.opacity = "0.5";
        });
        
        row.addEventListener("dragend", () => {
            row.style.opacity = "1";
            smBody.querySelectorAll("tr.draggable-row").forEach(r => r.style.borderTop = "");
        });
        
        row.addEventListener("dragover", (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
            row.style.borderTop = "2px solid var(--accent-blue)";
        });
        
        row.addEventListener("dragleave", () => {
            row.style.borderTop = "";
        });
        
        row.addEventListener("drop", (e) => {
            e.preventDefault();
            row.style.borderTop = "";
            const draggedId = e.dataTransfer.getData("text/plain");
            const targetId = row.getAttribute("data-id");
            
            if (draggedId !== targetId) {
                const draggedIdx = state.currentReportSmItems.findIndex(t => t.id === draggedId);
                const targetIdx = state.currentReportSmItems.findIndex(t => t.id === targetId);
                
                if (draggedIdx !== -1 && targetIdx !== -1) {
                    const [removed] = state.currentReportSmItems.splice(draggedIdx, 1);
                    state.currentReportSmItems.splice(targetIdx, 0, removed);
                    renderReportView();
                }
            }
        });
    });

    // Drag and Drop for PR cards
    const prListContainer = document.querySelector(".report-pr-list-container");
    if (prListContainer) {
        prListContainer.querySelectorAll(".draggable-pr-card").forEach(card => {
            card.addEventListener("dragstart", (e) => {
                if (state.draggingPub) {
                    e.preventDefault();
                    return;
                }
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", card.getAttribute("data-id"));
                card.style.opacity = "0.5";
            });
            
            card.addEventListener("dragend", () => {
                card.style.opacity = "1";
                prListContainer.querySelectorAll(".draggable-pr-card").forEach(c => c.style.borderTop = "");
            });
            
            card.addEventListener("dragover", (e) => {
                if (state.draggingPub) return;
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                card.style.borderTop = "3px solid var(--accent-blue)";
            });
            
            card.addEventListener("dragleave", () => {
                if (state.draggingPub) return;
                card.style.borderTop = "";
            });
            
            card.addEventListener("drop", (e) => {
                if (state.draggingPub) return;
                e.preventDefault();
                card.style.borderTop = "";
                const draggedId = e.dataTransfer.getData("text/plain");
                const targetId = card.getAttribute("data-id");
                
                if (draggedId !== targetId) {
                    const draggedIdx = state.currentReportPrItems.findIndex(t => t.id === draggedId);
                    const targetIdx = state.currentReportPrItems.findIndex(t => t.id === targetId);
                    
                    if (draggedIdx !== -1 && targetIdx !== -1) {
                        const [removed] = state.currentReportPrItems.splice(draggedIdx, 1);
                        state.currentReportPrItems.splice(targetIdx, 0, removed);
                        renderReportView();
                    }
                }
            });
        });
    }

    // Pointer-Event based Drag and Drop for individual Publications inside PR tasks
    let activeCard = null;
    let dragClone = null;
    let startX = 0;
    let startY = 0;
    let cardStartX = 0;
    let cardStartY = 0;
    let lastTargetCard = null;
    let taskId = null;
    let pubIdx = -1;

    document.querySelectorAll(".draggable-pub-card").forEach(card => {
        // Pointer down starts the dragging operation
        card.addEventListener("pointerdown", (e) => {
            // Only handle primary left pointer click/touch
            if (e.button !== 0) return;
            
            // Check if clicking inside input or interactive element
            if (e.target.closest("a, button, input, select, textarea")) {
                return;
            }
            
            activeCard = card;
            taskId = card.getAttribute("data-task-id");
            pubIdx = parseInt(card.getAttribute("data-pub-idx"));
            
            const rect = card.getBoundingClientRect();
            startX = e.clientX;
            startY = e.clientY;
            cardStartX = rect.left;
            cardStartY = rect.top;
            
            // Create a 100% solid clone of the card to follow the pointer
            dragClone = card.cloneNode(true);
            dragClone.classList.add("pointer-drag-clone");
            Object.assign(dragClone.style, {
                position: "fixed",
                left: `${cardStartX}px`,
                top: `${cardStartY}px`,
                width: `${rect.width}px`,
                height: `${rect.height}px`,
                zIndex: "99999",
                pointerEvents: "none",
                opacity: "1",
                transform: "scale(1.02)",
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
                transition: "none",
                cursor: "grabbing",
                border: "1.5px solid var(--accent-blue)"
            });
            
            document.body.appendChild(dragClone);
            card.classList.add("pointer-dragging");
            state.draggingPub = true; // Stop parent PR card reordering listeners from capturing events
            
            window.addEventListener("pointermove", onPointerMove);
            window.addEventListener("pointerup", onPointerUp);
            
            // Prevent text selection
            e.preventDefault();
        });
    });

    function onPointerMove(e) {
        if (!dragClone) return;
        
        // Move cloned card with cursor offset
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        dragClone.style.left = `${cardStartX + dx}px`;
        dragClone.style.top = `${cardStartY + dy}px`;
        
        // Identify target card under the cursor
        const element = document.elementFromPoint(e.clientX, e.clientY);
        const targetCard = element ? element.closest(".draggable-pub-card") : null;
        
        if (lastTargetCard && lastTargetCard !== targetCard) {
            lastTargetCard.classList.remove("drag-over");
            lastTargetCard = null;
        }
        
        if (targetCard && targetCard !== activeCard) {
            const targetTaskId = targetCard.getAttribute("data-task-id");
            if (targetTaskId === taskId) {
                targetCard.classList.add("drag-over");
                lastTargetCard = targetCard;
            }
        }
    }

    function onPointerUp(e) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        
        if (dragClone) {
            dragClone.remove();
            dragClone = null;
        }
        
        if (activeCard) {
            activeCard.classList.remove("pointer-dragging");
        }
        
        if (lastTargetCard) {
            lastTargetCard.classList.remove("drag-over");
            const targetPubIdx = parseInt(lastTargetCard.getAttribute("data-pub-idx"));
            
            const task = state.tasks.find(t => t.id === taskId);
            if (task && task.publicationsList) {
                const [removed] = task.publicationsList.splice(pubIdx, 1);
                task.publicationsList.splice(targetPubIdx, 0, removed);
                
                const reportTask = state.currentReportPrItems.find(t => t.id === taskId);
                if (reportTask && reportTask !== task) {
                    reportTask.publicationsList = [...task.publicationsList];
                }
                
                // Update derived fields
                task.publication = task.publicationsList.map(p => p.name).filter(Boolean).join(", ");
                task.liveLink = task.publicationsList.length > 0 ? task.publicationsList[0].link : "";
                task.image = task.publicationsList.length > 0 ? task.publicationsList[0].image : "";
                task.date = task.publicationsList.length > 0 ? (task.publicationsList[0].date || "") : "";
                task.week = task.date ? getWeekFromDateStr(task.date) : "Week 1";
                
                if (reportTask && reportTask !== task) {
                    reportTask.publication = task.publication;
                    reportTask.liveLink = task.liveLink;
                    reportTask.image = task.image;
                    reportTask.date = task.date;
                    reportTask.week = task.week;
                }
                
                saveData(task);
                renderReportView();
            }
        }
        
        state.draggingPub = false;
        activeCard = null;
        lastTargetCard = null;
    }
}

// ====================================================
// POWERPOINT (.PPTX) REPORT EXPORT ENGINE
// ====================================================

// Known logo dimensions dictionary for instant, mathematically exact aspect-ratio scaling
const KNOWN_LOGO_DIMS = {
    "inputs/RVNL logo.png": { width: 2130, height: 400 },
    "inputs/RVNL (R)logo_vector.png": { width: 1934, height: 1007 },
    "inputs/candour logo.png": { width: 1063, height: 307 },
    "inputs/icode black.png": { width: 844, height: 220 },
    "inputs/ldcs logo.png": { width: 332, height: 84 },
    "inputs/logo kompact-text-shapes-2x.png": { width: 2016, height: 446 },
    "inputs/1920_bt-group-logo-png.png": { width: 1200, height: 600 },
    "inputs/BT_Logo_Purple_RGB.png": { width: 788, height: 788 },
    "inputs/greenshine logo.png": { width: 1024, height: 1024 },
    "inputs/Greenshine logo_final.png": { width: 2015, height: 797 },
    "inputs/dynpro.png": { width: 800, height: 226 },
    "inputs/8th sin.png": { width: 2172, height: 724 },
    "inputs/candour C.png": { width: 301, height: 300 },
    "inputs/NIIT REVISED.png": { width: 870, height: 870 },
    "inputs/NIIT_MTS_logo.png": { width: 870, height: 870 }
};

// Helper: Load local or remote image, extract natural dimensions and return base64/path
async function getImageInfo(src) {
    if (!src || typeof src !== 'string') return null;
    src = src.trim();
    if (!src) return null;

    // 1. Data URLs (already base64)
    if (src.startsWith('data:image/')) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                resolve({
                    data: src,
                    isBase64: true,
                    width: img.naturalWidth || 400,
                    height: img.naturalHeight || 300
                });
            };
            img.onerror = () => {
                resolve({
                    data: src,
                    isBase64: true,
                    width: 400,
                    height: 300
                });
            };
            img.src = src;
        });
    }

    const known = KNOWN_LOGO_DIMS[src];

    // 2. Blob URLs (e.g. freshly uploaded preview thumbnails)
    if (src.startsWith('blob:')) {
        try {
            const res = await fetch(src);
            const blob = await res.blob();
            const base64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    resolve({
                        data: base64,
                        isBase64: true,
                        width: img.naturalWidth || (known ? known.width : 400),
                        height: img.naturalHeight || (known ? known.height : 300)
                    });
                };
                img.onerror = () => resolve({
                    data: base64,
                    isBase64: true,
                    width: known ? known.width : 400,
                    height: known ? known.height : 300
                });
                img.src = base64;
            });
        } catch (e) {
            console.warn("Failed to load blob image as base64:", e);
        }
    }

    // 3. Remote or local URLs: convert to Base64 via direct fetch or backend proxy
    // Converting to Base64 ensures PptxGenJS never fails with CORS or XHR errors
    try {
        let res = null;
        const isRemote = src.startsWith('http://') || src.startsWith('https://');
        const isFirebase = src.includes('firebasestorage.googleapis.com') || src.includes('firebasestorage.app');

        if (isFirebase) {
            // Firebase storage URLs block cross-origin requests; route immediately through proxy
            const proxyUrl = `/api/proxy?url=${encodeURIComponent(src)}`;
            res = await fetch(proxyUrl);
        } else if (isRemote) {
            try {
                res = await fetch(src);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
            } catch (fetchErr) {
                const proxyUrl = `/api/proxy?url=${encodeURIComponent(src)}`;
                res = await fetch(proxyUrl);
            }
        } else {
            res = await fetch(src);
        }

        if (res && res.ok) {
            const blob = await res.blob();
            const base64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
            if (base64 && base64.startsWith('data:image/')) {
                return new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => {
                        resolve({
                            data: base64,
                            isBase64: true,
                            width: img.naturalWidth || (known ? known.width : 400),
                            height: img.naturalHeight || (known ? known.height : 300)
                        });
                    };
                    img.onerror = () => resolve({
                        data: base64,
                        isBase64: true,
                        width: known ? known.width : 400,
                        height: known ? known.height : 300
                    });
                    img.src = base64;
                });
            }
        }
    } catch (e) {
        console.warn("Proxy/fetch image conversion failed for:", src, e);
    }

    // 4. Fallback: Image object with CORS and canvas conversion
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';

        const timeout = setTimeout(() => {
            resolveFallback(src);
        }, 3000);

        function resolveFallback(url) {
            clearTimeout(timeout);
            const img2 = new Image();
            img2.onload = () => {
                resolve({
                    data: url,
                    isBase64: false,
                    width: img2.naturalWidth || (known ? known.width : 400),
                    height: img2.naturalHeight || (known ? known.height : 300)
                });
            };
            img2.onerror = () => {
                resolve(known ? {
                    data: url,
                    isBase64: false,
                    width: known.width,
                    height: known.height
                } : null);
            };
            img2.src = url;
        }

        img.onload = () => {
            clearTimeout(timeout);
            try {
                const canvas = document.createElement('canvas');
                canvas.width = img.naturalWidth || img.width || (known ? known.width : 300);
                canvas.height = img.naturalHeight || img.height || (known ? known.height : 200);
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                const dataUrl = canvas.toDataURL('image/png');
                resolve({
                    data: dataUrl,
                    isBase64: true,
                    width: img.naturalWidth || canvas.width,
                    height: img.naturalHeight || canvas.height
                });
            } catch (err) {
                resolve({
                    data: src,
                    isBase64: false,
                    width: img.naturalWidth || (known ? known.width : 400),
                    height: img.naturalHeight || (known ? known.height : 300)
                });
            }
        };

        img.onerror = () => {
            clearTimeout(timeout);
            resolveFallback(src);
        };

        try {
            img.src = encodeURI(src);
        } catch (e) {
            img.src = src;
        }
    });
}

// Calculate proportional width and height preserving aspect ratio
function fitImageDimensions(imgWidth, imgHeight, maxW, maxH) {
    if (!imgWidth || !imgHeight || imgWidth <= 0 || imgHeight <= 0) {
        return { w: maxW, h: maxH };
    }
    const ar = imgWidth / imgHeight;
    let w = maxW;
    let h = maxW / ar;
    if (h > maxH) {
        h = maxH;
        w = maxH * ar;
    }
    return { w, h };
}

// Add an image to a slide preserving aspect ratio and centered inside bounding box
function addImageSafe(slide, imgInfo, { x, y, maxW, maxH }) {
    if (!imgInfo || !imgInfo.data) return false;
    // CRITICAL: In browser environments, PptxGenJS aborts the presentation download
    // if an external non-base64 image path fails via XMLHttpRequest.
    // If imgInfo is not base64, skip passing to slide.addImage to prevent fatal download crashes.
    if (!imgInfo.isBase64) {
        console.warn("Skipping non-base64 image to prevent PPT crash:", imgInfo.data);
        return false;
    }
    try {
        const { w, h } = fitImageDimensions(imgInfo.width, imgInfo.height, maxW, maxH);
        const offsetX = x + (maxW - w) / 2;
        const offsetY = y + (maxH - h) / 2;

        const imgOpt = {
            x: offsetX,
            y: offsetY,
            w: w,
            h: h,
            data: imgInfo.data
        };
        slide.addImage(imgOpt);
        return true;
    } catch (e) {
        console.warn("Failed to add image safe:", e);
        return false;
    }
}

// Clean HTML entities for text inside PPT slides
function cleanPptText(text) {
    if (!text) return "";
    return String(text)
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .trim();
}

// Main function to compile and download PowerPoint presentation
async function exportReportToPPT() {
    const btn = document.getElementById("export-ppt-btn");
    const originalBtnHtml = btn ? btn.innerHTML : "";

    try {
        if (typeof PptxGenJS === 'undefined') {
            showToast("Loading PowerPoint generator engine...", "info");
            await new Promise((resolve, reject) => {
                const script = document.createElement("script");
                script.src = "https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js";
                script.onload = resolve;
                script.onerror = () => reject(new Error("Unable to load PptxGenJS library."));
                document.head.appendChild(script);
            });
        }

        if (btn) {
            btn.setAttribute("disabled", "true");
            btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Generating PPT...`;
        }
        showToast("Compiling presentation slides & embedding creatives...", "info");

        // 1. Gather active client & report settings
        const activeClient = state.activeClient || "RVNL";
        const clientFullName = getClientFullName(activeClient);
        const periodType = document.getElementById("report-period-type") ? document.getElementById("report-period-type").value : "monthly";
        const selectedMonth = document.getElementById("report-month") ? document.getElementById("report-month").value : getCurrentMonthStr();
        const periodText = document.getElementById("report-meta-period") ? document.getElementById("report-meta-period").textContent : `${selectedMonth} Report`;
        const dateGenerated = document.getElementById("report-meta-date") ? document.getElementById("report-meta-date").textContent : new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        const reportSubtitle = document.getElementById("report-client-subtitle") ? document.getElementById("report-client-subtitle").textContent : "PR, Social Media & Creative Marketing Report";

        let narrativeText = "";
        const narrativeEl = document.getElementById("report-narrative-text");
        const editNarrativeEl = document.getElementById("edit-report-narrative");
        if (narrativeEl && narrativeEl.textContent.trim()) {
            narrativeText = narrativeEl.textContent.trim();
        } else if (editNarrativeEl && editNarrativeEl.value.trim()) {
            narrativeText = editNarrativeEl.value.trim();
        }

        // Active filtered report items (excluding excluded items)
        const smItems = (state.currentReportSmItems || []).filter(t => !state.excludedReportTaskIds.has(t.id));
        const prItems = (state.currentReportPrItems || []).filter(t => !state.excludedReportTaskIds.has(t.id));
        const creativeItems = (state.currentReportCreativeItems || []).filter(t => !state.excludedReportTaskIds.has(t.id));
        const dcItems = (state.currentReportDcItems || []).filter(t => !state.excludedReportTaskIds.has(t.id));

        // Preload logos with natural dimensions
        const rawClientLogo = (activeClient === "RVNL") ? "inputs/RVNL logo.png" : getClientLogo(activeClient);
        const [clientLogoInfo, candourLogoInfo, rvnlCoverLogoInfo] = await Promise.all([
            getImageInfo(rawClientLogo),
            getImageInfo("inputs/candour logo.png"),
            getImageInfo("inputs/RVNL logo.png")
        ]);

        // 2. Initialize presentation
        const pptx = new PptxGenJS();
        pptx.layout = 'LAYOUT_16x9'; // 10" x 5.625"
        pptx.author = 'Candour Communications';
        pptx.company = 'Candour Communications';
        pptx.revision = '1';
        pptx.subject = `${clientFullName} - Review Report`;
        pptx.title = `${clientFullName} - ${periodText}`;

        let slideNumber = 0;

        // Brand colors
        let brandAccent = '2563EB'; // Candour Royal Blue
        if (activeClient === 'RVNL') brandAccent = 'C2410C';
        else if (activeClient === 'BT Group') brandAccent = '7C3AED';
        else if (activeClient === 'Legrand') brandAccent = 'DC2626';

        // Slide Header Helper
        function addSlideHeader(slide, titleText) {
            slide.addShape(pptx.ShapeType.rect, {
                x: 0, y: 0, w: 10, h: 0.08,
                fill: { color: brandAccent },
                line: { color: brandAccent, width: 0 }
            });
            slide.addText(titleText, {
                x: 0.6, y: 0.22, w: 6.8, h: 0.45,
                fontSize: 18, bold: true, color: '0F172A',
                fontFace: 'Segoe UI'
            });
            if (clientLogoInfo) {
                addImageSafe(slide, clientLogoInfo, {
                    x: 7.6, y: 0.18, maxW: 1.8, maxH: 0.45
                });
            } else {
                slide.addText(activeClient, {
                    x: 7.4, y: 0.22, w: 2.0, h: 0.4,
                    fontSize: 12, bold: true, color: '64748B', align: 'right',
                    fontFace: 'Segoe UI'
                });
            }
            slide.addShape(pptx.ShapeType.line, {
                x: 0.6, y: 0.72, w: 8.8, h: 0,
                line: { color: 'E2E8F0', width: 1 }
            });
        }

        // Slide Footer Helper
        function addSlideFooter(slide) {
            slideNumber++;
            slide.addShape(pptx.ShapeType.line, {
                x: 0.6, y: 5.15, w: 8.8, h: 0,
                line: { color: 'E2E8F0', width: 1 }
            });
            slide.addText(`Candour Communications  |  ${clientFullName} - ${periodText}`, {
                x: 0.6, y: 5.2, w: 7.4, h: 0.35,
                fontSize: 8.5, color: '94A3B8',
                fontFace: 'Segoe UI'
            });
            slide.addText(`${slideNumber}`, {
                x: 8.2, y: 5.2, w: 1.2, h: 0.35,
                fontSize: 8.5, color: '94A3B8', align: 'right',
                fontFace: 'Segoe UI'
            });
        }

        // ----------------------------------------------------
        // SLIDE 1: COVER PAGE
        // ----------------------------------------------------
        const toggleRvnlCover = document.getElementById("toggle-rvnl-cover");
        const isRvnlMonthlyCover = activeClient === "RVNL" && periodType === "monthly" && (!toggleRvnlCover || toggleRvnlCover.checked);

        if (isRvnlMonthlyCover) {
            const coverSlide = pptx.addSlide();
            coverSlide.background = { color: 'FFFFFF' };
            slideNumber++;

            coverSlide.addShape(pptx.ShapeType.rect, {
                x: 0, y: 0, w: 10, h: 0.1,
                fill: { color: 'C2410C' }
            });

            // RVNL Logo with strict aspect-ratio preservation (Native 5.325:1)
            if (rvnlCoverLogoInfo) {
                addImageSafe(coverSlide, rvnlCoverLogoInfo, {
                    x: 2.5, y: 0.55, maxW: 5.0, maxH: 0.94
                });
            }

            coverSlide.addText(`${selectedMonth} - PR & SM Coverage Report`, {
                x: 0.8, y: 1.75, w: 8.4, h: 0.6,
                fontSize: 22, bold: true, color: '000000', align: 'center',
                fontFace: 'Segoe UI'
            });

            coverSlide.addShape(pptx.ShapeType.rect, {
                x: 1.2, y: 2.5, w: 7.6, h: 2.2,
                fill: { color: 'F8FAFC' },
                line: { color: 'CBD5E1', width: 1 }
            });

            coverSlide.addText([
                { text: "The various media activities have been accomplished by us with active guidance\nand support by the RVNL's PR Team:\n\n", options: { bold: true, fontSize: 13, color: '1E293B' } },
                { text: "1. Mr. Anil Kumar Saxena, Sr. Advisor Media\n\n", options: { bold: true, fontSize: 13, color: '0F172A' } },
                { text: "2. Ms. Chetna Magu, Manager Public Relations & Corporate Communication", options: { bold: true, fontSize: 13, color: '0F172A' } }
            ], {
                x: 1.4, y: 2.65, w: 7.2, h: 1.9,
                align: 'center', fontFace: 'Segoe UI'
            });

            coverSlide.addText("Agency Partner: Candour Communications  |  candour.co.in", {
                x: 0.8, y: 5.0, w: 8.4, h: 0.4,
                fontSize: 10, color: '64748B', align: 'center', bold: true,
                fontFace: 'Segoe UI'
            });
        } else {
            const coverSlide = pptx.addSlide();
            coverSlide.background = { color: 'FFFFFF' };
            slideNumber++;

            coverSlide.addShape(pptx.ShapeType.rect, {
                x: 0, y: 0, w: 10, h: 0.15,
                fill: { color: brandAccent }
            });
            coverSlide.addShape(pptx.ShapeType.rect, {
                x: 9.85, y: 0.15, w: 0.15, h: 5.475,
                fill: { color: '3B82F6' }
            });

            // Client Logo with aspect-ratio preservation
            if (clientLogoInfo) {
                addImageSafe(coverSlide, clientLogoInfo, {
                    x: 0.8, y: 0.65, maxW: 3.2, maxH: 0.95
                });
            }

            coverSlide.addText(clientFullName, {
                x: 0.8, y: 1.8, w: 8.4, h: 0.7,
                fontSize: 26, bold: true, color: '0F172A',
                fontFace: 'Segoe UI'
            });

            coverSlide.addText(reportSubtitle, {
                x: 0.8, y: 2.55, w: 8.4, h: 0.4,
                fontSize: 15, color: brandAccent, bold: true,
                fontFace: 'Segoe UI'
            });

            coverSlide.addShape(pptx.ShapeType.rect, {
                x: 0.8, y: 3.25, w: 8.4, h: 1.65,
                fill: { color: 'F8FAFC' },
                line: { color: 'E2E8F0', width: 1 }
            });

            coverSlide.addText([
                { text: "REPORT PERIOD\n", options: { fontSize: 9, bold: true, color: '64748B' } },
                { text: `${periodText}\n\n`, options: { fontSize: 13, bold: true, color: '0F172A' } },
                { text: "AGENCY PARTNER\n", options: { fontSize: 9, bold: true, color: '64748B' } },
                { text: "Candour Communications", options: { fontSize: 13, bold: true, color: '0F172A' } }
            ], {
                x: 1.1, y: 3.45, w: 3.9, h: 1.3,
                fontFace: 'Segoe UI'
            });

            coverSlide.addText([
                { text: "DATE GENERATED\n", options: { fontSize: 9, bold: true, color: '64748B' } },
                { text: `${dateGenerated}\n\n`, options: { fontSize: 13, bold: true, color: '0F172A' } },
                { text: "DOCUMENT TYPE\n", options: { fontSize: 9, bold: true, color: '64748B' } },
                { text: "Executive Deliverables & Coverage Review", options: { fontSize: 13, bold: true, color: '0F172A' } }
            ], {
                x: 5.1, y: 3.45, w: 3.9, h: 1.3,
                fontFace: 'Segoe UI'
            });
        }

        // ----------------------------------------------------
        // SLIDE 2: EXECUTIVE SUMMARY & KPIS
        // ----------------------------------------------------
        const summarySlide = pptx.addSlide();
        summarySlide.background = { color: 'FFFFFF' };
        addSlideHeader(summarySlide, "1. Executive Activity Summary");
        addSlideFooter(summarySlide);

        const statCards = [];
        if (activeClient === "iCode") {
            let organicCount = 0, paidCount = 0, planoCount = 0, murphyCount = 0, redmondCount = 0;
            [...smItems, ...prItems, ...creativeItems].forEach(t => {
                const cTypes = Array.isArray(t.campaignType) ? t.campaignType : (t.campaignType ? [t.campaignType] : []);
                if (cTypes.includes("Organic")) organicCount++;
                if (cTypes.includes("Paid")) paidCount++;
                const centers = t.centers || [];
                if (centers.includes("Plano")) planoCount++;
                if (centers.includes("Murphy")) murphyCount++;
                if (centers.includes("Redmond")) redmondCount++;
            });
            statCards.push({ num: organicCount, label: "ORGANIC CAMPAIGNS" });
            statCards.push({ num: paidCount, label: "PAID CAMPAIGNS" });
            statCards.push({ num: planoCount, label: "PLANO CENTER" });
            statCards.push({ num: murphyCount, label: "MURPHY CENTER" });
            statCards.push({ num: redmondCount, label: "REDMOND CENTER" });
        } else if (isPROnlyClient(activeClient)) {
            const totalPrPubs = getPRPublicationsCount([...smItems, ...prItems, ...creativeItems]);
            statCards.push({ num: totalPrPubs, label: "PRESS COVERAGE ITEMS" });
            statCards.push({ num: prItems.length, label: "PR ACTIVITIES" });
        } else if (activeClient === "BT Group") {
            statCards.push({ num: smItems.length, label: "SOCIAL MEDIA POSTS" });
            statCards.push({ num: creativeItems.length, label: "COLLATERALS & DESIGNS" });
        } else if (activeClient === "Legrand" || activeClient === "Kompact AI") {
            const totalPrPubs = getPRPublicationsCount([...smItems, ...prItems, ...creativeItems]);
            const pubSmCount = smItems.filter(t => t.status === "Published/Closed").length;
            statCards.push({ num: pubSmCount, label: "SOCIAL MEDIA POSTS" });
            statCards.push({ num: totalPrPubs, label: "PRESS COVERAGE ITEMS" });
            statCards.push({ num: prItems.length, label: "PR ACTIVITIES" });
        } else {
            const totalPrPubs = (periodType === "weekly") ? 0 : getPRPublicationsCount([...smItems, ...prItems, ...creativeItems]);
            const prActivitiesLabel = (activeClient === "RVNL" || activeClient === "Dynpro" || activeClient === "8th Sin" || activeClient === "Greenshine Solar") ? "PR ACTIVITIES" : "PRESS RELEASES ISSUED";
            statCards.push({ num: smItems.length, label: "SOCIAL MEDIA POSTS" });
            if (periodType !== "weekly") {
                statCards.push({ num: totalPrPubs, label: "PRESS COVERAGE ITEMS" });
            }
            statCards.push({ num: prItems.length, label: prActivitiesLabel });
            statCards.push({ num: creativeItems.length, label: "COLLATERALS & DESIGNS" });
        }

        const cardCount = statCards.length;
        const totalW = 8.8;
        const cardGap = cardCount > 4 ? 0.15 : 0.25;
        const cardW = (totalW - (cardGap * (cardCount - 1))) / cardCount;

        statCards.forEach((c, idx) => {
            const cx = 0.6 + idx * (cardW + cardGap);
            summarySlide.addShape(pptx.ShapeType.rect, {
                x: cx, y: 1.0, w: cardW, h: 1.05,
                fill: { color: 'F8FAFC' },
                line: { color: 'E2E8F0', width: 1 }
            });
            summarySlide.addText(`${c.num}`, {
                x: cx, y: 1.08, w: cardW, h: 0.55,
                fontSize: cardCount > 4 ? 22 : 26, bold: true, color: brandAccent, align: 'center',
                fontFace: 'Segoe UI'
            });
            summarySlide.addText(c.label, {
                x: cx, y: 1.62, w: cardW, h: 0.35,
                fontSize: cardCount > 4 ? 7.5 : 8.5, bold: true, color: '64748B', align: 'center',
                fontFace: 'Segoe UI'
            });
        });

        // Narrative box
        summarySlide.addShape(pptx.ShapeType.rect, {
            x: 0.6, y: 2.25, w: 8.8, h: 2.7,
            fill: { color: 'F8FAFC' },
            line: { color: 'E2E8F0', width: 1 }
        });
        summarySlide.addShape(pptx.ShapeType.rect, {
            x: 0.6, y: 2.25, w: 0.08, h: 2.7,
            fill: { color: brandAccent },
            line: { color: brandAccent, width: 0 }
        });
        summarySlide.addText("Executive Highlights & Strategic Summary", {
            x: 0.85, y: 2.4, w: 8.3, h: 0.35,
            fontSize: 12, bold: true, color: '0F172A',
            fontFace: 'Segoe UI'
        });
        summarySlide.addText(cleanPptText(narrativeText) || "During this period, Candour Communications spearheaded media relations, digital communication strategies, and client outreach deliverables.", {
            x: 0.85, y: 2.8, w: 8.3, h: 2.0,
            fontSize: 10.5, color: '334155', fontFace: 'Segoe UI', lineSpacing: 16
        });

        // ----------------------------------------------------
        // SLIDE 3+: SOCIAL MEDIA ACTIVITIES (WITH CREATIVE THUMBNAILS)
        // ----------------------------------------------------
        if (!isPROnlyClient(activeClient) && smItems.length > 0) {
            // Preload all thumbnail images
            const smImages = await Promise.all(
                smItems.map(item => item.image ? getImageInfo(item.image) : Promise.resolve(null))
            );
            const hasAnyImages = smImages.some(img => !!img);

            const rowsPerPage = hasAnyImages ? 3 : 6;
            const chunks = [];
            for (let i = 0; i < smItems.length; i += rowsPerPage) {
                chunks.push({
                    items: smItems.slice(i, i + rowsPerPage),
                    images: smImages.slice(i, i + rowsPerPage)
                });
            }

            chunks.forEach((chunk, chunkIdx) => {
                const smSlide = pptx.addSlide();
                smSlide.background = { color: 'FFFFFF' };
                const titleStr = chunks.length > 1
                    ? `2. Social Media Activities (${chunkIdx + 1}/${chunks.length})`
                    : `2. Social Media Activities`;
                addSlideHeader(smSlide, titleStr);
                addSlideFooter(smSlide);

                const tableRows = [];
                const colWidths = hasAnyImages
                    ? [0.5, 1.1, 1.6, 3.1, 1.25, 1.25]
                    : [0.5, 1.3, 4.4, 1.4, 1.2];

                if (hasAnyImages) {
                    tableRows.push([
                        { text: "Sl.", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                        { text: (activeClient === "iCode" ? "Campaign" : "Platform"), options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Creative Preview", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                        { text: "Activity Details", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Status / Date", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Verification Link", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } }
                    ]);
                } else {
                    tableRows.push([
                        { text: "Sl.", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                        { text: (activeClient === "iCode" ? "Campaign" : "Platform"), options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Activity Details", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Status / Date", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Verification Link", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } }
                    ]);
                }

                chunk.items.forEach((item, itemIdx) => {
                    const globalIdx = chunkIdx * rowsPerPage + itemIdx + 1;
                    const rowBg = (itemIdx % 2 === 0) ? 'FFFFFF' : 'F8FAFC';
                    const imgInfo = chunk.images[itemIdx];

                    let dateDisplay = item.date ? standardizeDateString(item.date) : (item.week || item.status || 'Published');
                    let displayStatus = item.status || 'Published';
                    if (displayStatus === 'Sent for internal approval') displayStatus = 'WIP';

                    let linkCell = { text: displayStatus, options: { fontSize: 9, color: '64748B', fill: rowBg } };
                    if (item.liveLink && item.liveLink.startsWith('http')) {
                        linkCell = {
                            text: "View Link",
                            options: {
                                hyperlink: { url: item.liveLink },
                                fontSize: 9,
                                color: '2563EB',
                                underline: true,
                                fill: rowBg
                            }
                        };
                    } else if (item.liveLink) {
                        linkCell = { text: cleanPptText(item.liveLink), options: { fontSize: 9, color: '64748B', fill: rowBg } };
                    }

                    if (hasAnyImages) {
                        tableRows.push([
                            { text: `${globalIdx}`, options: { align: 'center', fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.platform || item.subType || "Social"), options: { bold: true, fontSize: 9, fill: rowBg } },
                            { text: imgInfo ? "" : "-", options: { align: 'center', fontSize: 9, color: '94A3B8', fill: rowBg } },
                            { text: cleanPptText(item.topic || item.title || ""), options: { fontSize: 9.5, fill: rowBg } },
                            { text: `${displayStatus}${item.date ? '\n(' + dateDisplay + ')' : ''}`, options: { fontSize: 9, fill: rowBg } },
                            linkCell
                        ]);
                    } else {
                        tableRows.push([
                            { text: `${globalIdx}`, options: { align: 'center', fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.platform || item.subType || "Social"), options: { bold: true, fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.topic || item.title || ""), options: { fontSize: 9, fill: rowBg } },
                            { text: `${displayStatus}${item.date ? ' (' + dateDisplay + ')' : ''}`, options: { fontSize: 9, fill: rowBg } },
                            linkCell
                        ]);
                    }
                });

                const tableY = 0.88;
                const headerRowH = 0.38;
                const dataRowH = hasAnyImages ? 1.18 : 0.58;
                const rowHeights = [headerRowH, ...chunk.items.map(() => dataRowH)];

                smSlide.addTable(tableRows, {
                    x: 0.6, y: tableY, w: 8.8,
                    colW: colWidths,
                    rowH: rowHeights,
                    border: { pt: 0.5, color: 'CBD5E1' }
                });

                // Embed creative images inside the table rows
                if (hasAnyImages) {
                    const previewCellX = 0.6 + colWidths[0] + colWidths[1]; // 0.6 + 0.5 + 1.1 = 2.2
                    const previewCellW = colWidths[2]; // 1.6

                    chunk.items.forEach((item, itemIdx) => {
                        const imgInfo = chunk.images[itemIdx];
                        if (imgInfo) {
                            const rowY = tableY + headerRowH + (itemIdx * dataRowH);
                            addImageSafe(smSlide, imgInfo, {
                                x: previewCellX + 0.08,
                                y: rowY + 0.08,
                                maxW: previewCellW - 0.16,
                                maxH: dataRowH - 0.16
                            });
                        }
                    });
                }
            });
        }

        // ----------------------------------------------------
        // SLIDE 4+: PR DELIVERABLES & MEDIA COVERAGE
        // ----------------------------------------------------
        if (activeClient !== "BT Group" && activeClient !== "iCode" && prItems.length > 0) {
            const prSectionNum = isPROnlyClient(activeClient) ? "2" : "3";
            const prSectionName = isPROnlyClient(activeClient) ? `${prSectionNum}. PR Activities & Media Coverage` : `${prSectionNum}. Press Releases & Media Coverage`;

            // A. PR Summary Table Slides
            const rowsPerPage = 6;
            const chunks = [];
            for (let i = 0; i < prItems.length; i += rowsPerPage) {
                chunks.push(prItems.slice(i, i + rowsPerPage));
            }

            chunks.forEach((chunk, chunkIdx) => {
                const prSlide = pptx.addSlide();
                prSlide.background = { color: 'FFFFFF' };
                const titleStr = chunks.length > 1
                    ? `${prSectionName} (${chunkIdx + 1}/${chunks.length})`
                    : prSectionName;
                addSlideHeader(prSlide, titleStr);
                addSlideFooter(prSlide);

                const tableRows = [];
                tableRows.push([
                    { text: "Sl.", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                    { text: "Category", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Topics / Announcements", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Publications", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Spokesperson", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Status", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } }
                ]);

                chunk.forEach((item, itemIdx) => {
                    const globalIdx = chunkIdx * rowsPerPage + itemIdx + 1;
                    const rowBg = (itemIdx % 2 === 0) ? 'FFFFFF' : 'F8FAFC';

                    let pubListStr = "";
                    if (item.publicationsList && item.publicationsList.length > 0) {
                        pubListStr = item.publicationsList.map(p => p.name).filter(Boolean).join(", ");
                    } else if (item.publication) {
                        pubListStr = item.publication;
                    } else {
                        pubListStr = "-";
                    }

                    tableRows.push([
                        { text: `${globalIdx}`, options: { align: 'center', fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.subType || "Press Release"), options: { bold: true, fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.topic || item.title || ""), options: { fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(pubListStr), options: { fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.spokesperson || "-"), options: { fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.status || "Published"), options: { fontSize: 9, fill: rowBg } }
                    ]);
                });

                prSlide.addTable(tableRows, {
                    x: 0.6, y: 0.95, w: 8.8,
                    colW: [0.5, 1.3, 3.4, 1.8, 0.9, 0.9],
                    rowH: [0.38, ...chunk.map(() => 0.58)],
                    border: { pt: 0.5, color: 'CBD5E1' }
                });
            });

            // B. Visual Press Clippings Slides
            const coverageCards = [];
            prItems.forEach(t => {
                const list = t.publicationsList || [];
                if (list.length > 0) {
                    list.forEach(pub => {
                        coverageCards.push({
                            topic: t.topic || t.title || "Press Release",
                            pubName: pub.name || "Publication",
                            date: pub.date ? standardizeDateString(pub.date) : (t.date || ""),
                            link: pub.link || "",
                            image: pub.clipping || pub.image || ""
                        });
                    });
                } else if (t.publication || t.image || t.liveLink) {
                    coverageCards.push({
                        topic: t.topic || t.title || "Press Release",
                        pubName: t.publication || "Publication",
                        date: t.date ? standardizeDateString(t.date) : "",
                        link: t.liveLink || "",
                        image: t.image || ""
                    });
                }
            });

            if (coverageCards.length > 0) {
                const cardsWithImages = await Promise.all(coverageCards.map(async card => {
                    let imgInfo = null;
                    if (card.image) {
                        try {
                            imgInfo = await getImageInfo(card.image);
                        } catch (e) {}
                    }
                    return { ...card, imgInfo };
                }));

                const cardsPerSlide = 2;
                const cardChunks = [];
                for (let i = 0; i < cardsWithImages.length; i += cardsPerSlide) {
                    cardChunks.push(cardsWithImages.slice(i, i + cardsPerSlide));
                }

                cardChunks.forEach((cChunk, cIdx) => {
                    const clipSlide = pptx.addSlide();
                    clipSlide.background = { color: 'FFFFFF' };
                    addSlideHeader(clipSlide, `Media Coverage Clippings (${cIdx + 1}/${cardChunks.length})`);
                    addSlideFooter(clipSlide);

                    cChunk.forEach((card, pos) => {
                        const cx = pos === 0 ? 0.6 : 5.15;
                        const cy = 0.95;
                        const cw = 4.25;
                        const ch = 4.0;

                        // Card background
                        clipSlide.addShape(pptx.ShapeType.rect, {
                            x: cx, y: cy, w: cw, h: ch,
                            fill: { color: 'F8FAFC' },
                            line: { color: 'CBD5E1', width: 1 }
                        });

                        // Publication Name
                        clipSlide.addText(cleanPptText(card.pubName), {
                            x: cx + 0.2, y: cy + 0.15, w: cw - 0.4, h: 0.35,
                            fontSize: 12, bold: true, color: '0F172A',
                            fontFace: 'Segoe UI'
                        });

                        // Date and link
                        const dateAndLink = [
                            { text: card.date ? `${card.date}  •  ` : '', options: { fontSize: 8.5, color: '64748B' } }
                        ];
                        if (card.link && card.link.startsWith('http')) {
                            dateAndLink.push({
                                text: "View Online Article",
                                options: { hyperlink: { url: card.link }, fontSize: 8.5, color: '2563EB', underline: true }
                            });
                        }
                        clipSlide.addText(dateAndLink, {
                            x: cx + 0.2, y: cy + 0.45, w: cw - 0.4, h: 0.25,
                            fontFace: 'Segoe UI'
                        });

                        // Topic headline snippet
                        clipSlide.addText(cleanPptText(card.topic), {
                            x: cx + 0.2, y: cy + 0.72, w: cw - 0.4, h: 0.45,
                            fontSize: 9.5, color: '334155', fontFace: 'Segoe UI'
                        });

                        // Image box
                        const imgBoxY = cy + 1.25;
                        const imgBoxH = ch - 1.45;
                        const imgBoxW = cw - 0.4;
                        if (card.imgInfo) {
                            const added = addImageSafe(clipSlide, card.imgInfo, {
                                x: cx + 0.2,
                                y: imgBoxY,
                                maxW: imgBoxW,
                                maxH: imgBoxH
                            });
                            if (!added) {
                                clipSlide.addShape(pptx.ShapeType.rect, {
                                    x: cx + 0.2, y: imgBoxY, w: imgBoxW, h: imgBoxH,
                                    fill: { color: 'F1F5F9' },
                                    line: { color: 'E2E8F0', width: 1 }
                                });
                                clipSlide.addText("Clipping Archived", {
                                    x: cx + 0.2, y: imgBoxY + (imgBoxH / 2) - 0.2, w: imgBoxW, h: 0.4,
                                    align: 'center', fontSize: 10, color: '94A3B8'
                                });
                            }
                        } else {
                            clipSlide.addShape(pptx.ShapeType.rect, {
                                x: cx + 0.2, y: imgBoxY, w: imgBoxW, h: imgBoxH,
                                fill: { color: 'F1F5F9' },
                                line: { color: 'E2E8F0', width: 1 }
                            });
                            clipSlide.addText("Published Article Record", {
                                x: cx + 0.2, y: imgBoxY + (imgBoxH / 2) - 0.2, w: imgBoxW, h: 0.4,
                                align: 'center', fontSize: 10, color: '94A3B8'
                            });
                        }
                    });
                });
            }
        }

        // ----------------------------------------------------
        // SLIDE 5+: CREATIVE COLLATERALS (WITH PREVIEW THUMBNAILS)
        // ----------------------------------------------------
        if (!isPROnlyClient(activeClient) && creativeItems.length > 0) {
            const sectionNum = activeClient === "BT Group" ? "3" : "4";

            // Preload creative images
            const creativeImages = await Promise.all(
                creativeItems.map(item => item.image ? getImageInfo(item.image) : Promise.resolve(null))
            );
            const hasAnyCrImages = creativeImages.some(img => !!img);

            const rowsPerPage = hasAnyCrImages ? 3 : 6;
            const chunks = [];
            for (let i = 0; i < creativeItems.length; i += rowsPerPage) {
                chunks.push({
                    items: creativeItems.slice(i, i + rowsPerPage),
                    images: creativeImages.slice(i, i + rowsPerPage)
                });
            }

            chunks.forEach((chunk, chunkIdx) => {
                const crSlide = pptx.addSlide();
                crSlide.background = { color: 'FFFFFF' };
                const titleStr = chunks.length > 1
                    ? `${sectionNum}. Creative Collaterals (${chunkIdx + 1}/${chunks.length})`
                    : `${sectionNum}. Creative Collaterals & Graphic Designs`;
                addSlideHeader(crSlide, titleStr);
                addSlideFooter(crSlide);

                const tableRows = [];
                const colWidths = hasAnyCrImages
                    ? [0.5, 1.3, 1.6, 3.8, 1.6]
                    : [0.6, 1.8, 4.6, 1.8];

                if (hasAnyCrImages) {
                    tableRows.push([
                        { text: "Sl.", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                        { text: "Category", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Creative Preview", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                        { text: "Deliverable / Asset Description", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Status / Remarks", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } }
                    ]);
                } else {
                    tableRows.push([
                        { text: "Sl.", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                        { text: "Category", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Deliverable / Asset Description", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                        { text: "Status / Remarks", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } }
                    ]);
                }

                chunk.items.forEach((item, itemIdx) => {
                    const globalIdx = chunkIdx * rowsPerPage + itemIdx + 1;
                    const rowBg = (itemIdx % 2 === 0) ? 'FFFFFF' : 'F8FAFC';
                    const imgInfo = chunk.images[itemIdx];

                    if (hasAnyCrImages) {
                        tableRows.push([
                            { text: `${globalIdx}`, options: { align: 'center', fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.category || item.subCategory || "Creative Asset"), options: { bold: true, fontSize: 9, fill: rowBg } },
                            { text: imgInfo ? "" : "-", options: { align: 'center', fontSize: 9, color: '94A3B8', fill: rowBg } },
                            { text: cleanPptText(item.title || item.topic || ""), options: { fontSize: 9.5, fill: rowBg } },
                            { text: cleanPptText(item.status || "Published"), options: { fontSize: 9, fill: rowBg } }
                        ]);
                    } else {
                        tableRows.push([
                            { text: `${globalIdx}`, options: { align: 'center', fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.category || item.subCategory || "Creative Asset"), options: { bold: true, fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.title || item.topic || ""), options: { fontSize: 9, fill: rowBg } },
                            { text: cleanPptText(item.status || "Published"), options: { fontSize: 9, fill: rowBg } }
                        ]);
                    }
                });

                const tableY = 0.88;
                const headerRowH = 0.38;
                const dataRowH = hasAnyCrImages ? 1.18 : 0.58;
                const rowHeights = [headerRowH, ...chunk.items.map(() => dataRowH)];

                crSlide.addTable(tableRows, {
                    x: 0.6, y: tableY, w: 8.8,
                    colW: colWidths,
                    rowH: rowHeights,
                    border: { pt: 0.5, color: 'CBD5E1' }
                });

                if (hasAnyCrImages) {
                    const previewCellX = 0.6 + colWidths[0] + colWidths[1]; // 0.6 + 0.5 + 1.3 = 2.4
                    const previewCellW = colWidths[2]; // 1.6

                    chunk.items.forEach((item, itemIdx) => {
                        const imgInfo = chunk.images[itemIdx];
                        if (imgInfo) {
                            const rowY = tableY + headerRowH + (itemIdx * dataRowH);
                            addImageSafe(crSlide, imgInfo, {
                                x: previewCellX + 0.08,
                                y: rowY + 0.08,
                                maxW: previewCellW - 0.16,
                                maxH: dataRowH - 0.16
                            });
                        }
                    });
                }
            });
        }

        // ----------------------------------------------------
        // SLIDE 6+: DIGITAL CAMPAIGNS
        // ----------------------------------------------------
        if (!isPROnlyClient(activeClient) && dcItems.length > 0) {
            const rowsPerPage = 6;
            const chunks = [];
            for (let i = 0; i < dcItems.length; i += rowsPerPage) {
                chunks.push(dcItems.slice(i, i + rowsPerPage));
            }

            chunks.forEach((chunk, chunkIdx) => {
                const dcSlide = pptx.addSlide();
                dcSlide.background = { color: 'FFFFFF' };
                addSlideHeader(dcSlide, `Digital Campaigns (${chunkIdx + 1}/${chunks.length})`);
                addSlideFooter(dcSlide);

                const tableRows = [];
                tableRows.push([
                    { text: "Sl.", options: { bold: true, fill: '1E293B', color: 'FFFFFF', align: 'center', fontSize: 10 } },
                    { text: "Campaign Type", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Campaign Name", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Platforms", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } },
                    { text: "Status / Remarks", options: { bold: true, fill: '1E293B', color: 'FFFFFF', fontSize: 10 } }
                ]);

                chunk.forEach((item, itemIdx) => {
                    const globalIdx = chunkIdx * rowsPerPage + itemIdx + 1;
                    const rowBg = (itemIdx % 2 === 0) ? 'FFFFFF' : 'F8FAFC';
                    tableRows.push([
                        { text: `${globalIdx}`, options: { align: 'center', fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.campaignType || "Campaign"), options: { bold: true, fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.title || item.name || ""), options: { fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.platforms || item.platform || "-"), options: { fontSize: 9, fill: rowBg } },
                        { text: cleanPptText(item.status || "Active"), options: { fontSize: 9, fill: rowBg } }
                    ]);
                });

                dcSlide.addTable(tableRows, {
                    x: 0.6, y: 0.95, w: 8.8,
                    colW: [0.6, 1.6, 3.6, 1.6, 1.4],
                    border: { pt: 0.5, color: 'CBD5E1' }
                });
            });
        }

        // ----------------------------------------------------
        // SLIDE 7: AEO & GEO VISIBILITY (IF ACTIVE)
        // ----------------------------------------------------
        const aeoSec = document.getElementById("report-sec-aeo-geo");
        if (aeoSec && aeoSec.style.display !== "none") {
            const aeoSlide = pptx.addSlide();
            aeoSlide.background = { color: 'FFFFFF' };
            addSlideHeader(aeoSlide, "AEO & GEO Search Engine Visibility");
            addSlideFooter(aeoSlide);

            const sovVal = document.getElementById("aeo-metric-sov")?.textContent || "0%";
            const mentionsVal = document.getElementById("aeo-metric-mentions")?.textContent || "0";
            const posVal = document.getElementById("aeo-metric-position")?.textContent || "0.0";
            const sourcesVal = document.getElementById("aeo-metric-sources")?.textContent || "0";

            const aeoMetrics = [
                { num: sovVal, label: "SHARE OF VOICE" },
                { num: mentionsVal, label: "BRAND MENTIONS" },
                { num: posVal, label: "AVERAGE POSITION" },
                { num: sourcesVal, label: "TOTAL CITATIONS" }
            ];

            aeoMetrics.forEach((m, idx) => {
                const cx = 0.6 + idx * (2.05 + 0.2);
                aeoSlide.addShape(pptx.ShapeType.rect, {
                    x: cx, y: 1.0, w: 2.05, h: 1.05,
                    fill: { color: 'F8FAFC' },
                    line: { color: 'E2E8F0', width: 1 }
                });
                aeoSlide.addText(m.num, {
                    x: cx, y: 1.08, w: 2.05, h: 0.55,
                    fontSize: 24, bold: true, color: '7C3AED', align: 'center',
                    fontFace: 'Segoe UI'
                });
                aeoSlide.addText(m.label, {
                    x: cx, y: 1.62, w: 2.05, h: 0.35,
                    fontSize: 8, bold: true, color: '64748B', align: 'center',
                    fontFace: 'Segoe UI'
                });
            });

            // Strategy takeaways card
            const geoInsights = document.getElementById("aeo-geo-insights-content")?.textContent || "";
            aeoSlide.addShape(pptx.ShapeType.rect, {
                x: 0.6, y: 2.3, w: 8.8, h: 2.65,
                fill: { color: 'F8FAFC' },
                line: { color: 'E2E8F0', width: 1 }
            });
            aeoSlide.addShape(pptx.ShapeType.rect, {
                x: 0.6, y: 2.3, w: 0.08, h: 2.65,
                fill: { color: '7C3AED' },
                line: { color: '7C3AED', width: 0 }
            });
            aeoSlide.addText("Generative Engine Optimization (GEO) Takeaways", {
                x: 0.85, y: 2.45, w: 8.3, h: 0.35,
                fontSize: 12, bold: true, color: '0F172A',
                fontFace: 'Segoe UI'
            });
            aeoSlide.addText(cleanPptText(geoInsights) || "Continuous optimization of authoritative brand narratives across generative AI search engines.", {
                x: 0.85, y: 2.85, w: 8.3, h: 1.95,
                fontSize: 10, color: '334155', fontFace: 'Segoe UI', lineSpacing: 16
            });
        }

        // ----------------------------------------------------
        // SLIDE 8: CLOSING / SIGN-OFF SLIDE
        // ----------------------------------------------------
        const endSlide = pptx.addSlide();
        endSlide.background = { color: 'FFFFFF' };
        slideNumber++;

        endSlide.addShape(pptx.ShapeType.rect, {
            x: 0, y: 0, w: 10, h: 0.12,
            fill: { color: brandAccent }
        });
        endSlide.addShape(pptx.ShapeType.rect, {
            x: 0, y: 5.5, w: 10, h: 0.125,
            fill: { color: '1E293B' }
        });

        if (candourLogoInfo) {
            addImageSafe(endSlide, candourLogoInfo, {
                x: 3.7, y: 1.25, maxW: 2.6, maxH: 0.85
            });
        }

        endSlide.addText("Thank You", {
            x: 1.0, y: 2.35, w: 8.0, h: 0.6,
            fontSize: 28, bold: true, color: '0F172A', align: 'center',
            fontFace: 'Segoe UI'
        });

        endSlide.addText("Candour Communications Team", {
            x: 1.0, y: 3.05, w: 8.0, h: 0.35,
            fontSize: 14, bold: true, color: brandAccent, align: 'center',
            fontFace: 'Segoe UI'
        });

        endSlide.addText("Strategic Communications, Media PR & Social Management Partner", {
            x: 1.0, y: 3.45, w: 8.0, h: 0.3,
            fontSize: 10.5, color: '64748B', align: 'center',
            fontFace: 'Segoe UI'
        });

        // ----------------------------------------------------
        // SAVE PRESENTATION FILE
        // ----------------------------------------------------
        const clientSafe = activeClient.replace(/[^a-zA-Z0-9_-]/g, '_');
        const periodSafe = periodText.replace(/[^a-zA-Z0-9_-]/g, '_');
        const fileName = `${clientSafe}_Report_${periodSafe}.pptx`;

        await pptx.writeFile({ fileName: fileName });
        showToast("PowerPoint report downloaded successfully!", "success");
    } catch (err) {
        console.error("Error generating PowerPoint presentation:", err);
        showToast(`Failed to generate PowerPoint: ${err.message}`, "error");
    } finally {
        if (btn) {
            btn.removeAttribute("disabled");
            btn.innerHTML = originalBtnHtml || `<i class="fa-solid fa-file-powerpoint"></i> Export to PPT (.pptx)`;
        }
    }
}

// ====================================================
// BACKUP, RESTORE & DATA EXPORT FUNCTIONS
// ====================================================

// Force-push localStorage data to Firestore (emergency recovery)
async function restoreLocalBackup() {
    const statusEl = document.getElementById('restore-local-status');
    const localRaw = localStorage.getItem('rvnl_tracker_data');

    if (!localRaw) {
        statusEl.textContent = '⚠️ No local backup found in this browser. Your data may already be in the cloud, or was never stored here.';
        statusEl.style.color = 'var(--accent-amber)';
        return;
    }

    let localTasks;
    try {
        localTasks = JSON.parse(localRaw);
    } catch(e) {
        statusEl.textContent = '✗ Could not read local backup — data is corrupted.';
        statusEl.style.color = 'var(--accent-red)';
        return;
    }

    if (!Array.isArray(localTasks) || localTasks.length === 0) {
        statusEl.textContent = '⚠️ Local backup is empty. Nothing to restore.';
        statusEl.style.color = 'var(--accent-amber)';
        return;
    }

    const confirmed = confirm(`Found ${localTasks.length} items in your local browser backup.\n\nThis will OVERWRITE the current cloud database (${state.tasks.length} items) with your local data.\n\nProceed?`);
    if (!confirmed) return;

    statusEl.textContent = `⏳ Uploading ${localTasks.length} items to Firestore...`;
    statusEl.style.color = 'var(--text-muted)';

    try {
        const docRef = db.collection('rvnl_tracker').doc('tasks_store');
        await docRef.set({
            tasks: localTasks,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        });

        state.tasks = localTasks;
        localStorage.removeItem('rvnl_tracker_data'); // clean up old local copy

        statusEl.textContent = `✅ Successfully restored ${localTasks.length} items from local backup to the cloud!`;
        statusEl.style.color = 'var(--accent-green)';
        setSyncStatus('synced');

        populateOwnerFilter();
        updateDashboard();
        renderTracker();
        switchTab('dashboard');
    } catch(err) {
        console.error('Restore failed:', err);
        statusEl.textContent = '✗ Upload failed: ' + err.message;
        statusEl.style.color = 'var(--accent-red)';
    }
}

function exportDatabase() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.tasks, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `rvnl_tracker_backup_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

function importDatabase() {
    const fileInput = document.getElementById("import-db-file");
    const file = fileInput.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importedData = JSON.parse(e.target.result);
                if (Array.isArray(importedData)) {
                    // Quick validation of array object structure
                    const valid = importedData.every(item => item.title && item.type);
                    if (valid) {
                        state.tasks = importedData;
                        saveData(null, true);
                        alert("Database imported successfully!");
                        populateOwnerFilter();
                        updateDashboard();
                        switchTab("dashboard");
                    } else {
                        alert("Import failed. The file format is invalid.");
                    }
                } else {
                    alert("Import failed. Backup must be a JSON array.");
                }
            } catch (err) {
                alert("Import failed. Could not parse JSON file: " + err.message);
            }
        };
        reader.readAsText(file);
    }
}
function resetDatabase() {
    if (confirm("WARNING: This will wipe out all custom modifications and restore the tracking database to the baseline (June 2026 Only). Do you wish to proceed?")) {
        state.tasks = [...INITIAL_DATA];
        saveData(null, true);
        populateOwnerFilter();
        updateDashboard();
        switchTab("dashboard");
        alert("Database restored to baseline successfully.");
    }
}

// ====================================================
// GOOGLE SHEET SYNC FUNCTIONS
// ====================================================

function updateGoogleSheetSyncUI() {
    const urlInput = document.getElementById("sheet-sync-url");
    const statusEl = document.getElementById("sync-url-status");
    const url = state.googleSheetSyncUrl || "";
    
    if (url) {
        if (urlInput) urlInput.value = url;
        if (statusEl) {
            statusEl.textContent = "Google Sheet Sync is active.";
            statusEl.style.color = "var(--accent-green)";
        }
    } else {
        if (urlInput) urlInput.value = "";
        if (statusEl) {
            statusEl.textContent = "Sync is currently disabled.";
            statusEl.style.color = "var(--text-muted)";
        }
    }
}

async function syncToGoogleSheet(action, task) {
    if (!task) return;
    const syncUrl = state.googleSheetSyncUrl;
    if (!syncUrl) return; // Sync is disabled

    let clientName = task.client || state.activeClient || "RVNL";
    if (clientName === "Greenshine Solar") {
        clientName = "Green Shine Solar";
    }

    const payload = {
        action: action, // "save" | "delete"
        client: clientName,
        user: state.currentUser || "Web Tool User",
        task: task
    };

    try {
        // Send background request to the Apps Script Web App
        fetch(syncUrl, {
            method: "POST",
            mode: "no-cors", // Bypasses CORS restrictions on redirects
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload),
            keepalive: true
        });
    } catch (err) {
        console.error("Failed to sync to Google Sheet:", err);
    }
}

// ====================================================
// GEMINI AI & SCRAPER INTEGRATION FUNCTIONS
// ====================================================

function updateApiKeyStatus() {
    const key = localStorage.getItem("rvnl_gemini_key");
    const statusEl = document.getElementById("api-key-status");
    const inputEl = document.getElementById("gemini-api-key");
    
    if (key) {
        if (statusEl) {
            statusEl.textContent = "Gemini API key is configured and saved securely.";
            statusEl.style.color = "var(--accent-green)";
        }
        if (inputEl) inputEl.value = "••••••••••••••••••••";
    } else {
        if (statusEl) {
            statusEl.textContent = "No API key configured.";
            statusEl.style.color = "var(--text-muted)";
        }
        if (inputEl) inputEl.value = "";
    }
}


async function handleAiNarrativeGeneration() {
    const geminiKey = localStorage.getItem("rvnl_gemini_key");
    const statusEl = document.getElementById("narrative-ai-status");
    
    if (!geminiKey) {
        alert("Please save a Gemini API Key in the settings tab first.");
        return;
    }
    
    // Gather all active report tasks
    const periodText = document.getElementById("report-meta-period").textContent;
    const repSm = document.getElementById("rep-stat-sm").textContent;
    const repPr = document.getElementById("rep-stat-pr").textContent;
    const repPrReleases = document.getElementById("rep-stat-pr-releases").textContent;
    const repCollateral = document.getElementById("rep-stat-collateral").textContent;

    // Get a list of task titles in the report
    const smTableRows = Array.from(document.querySelectorAll("#report-social-table-body tr"));
    const prTableRows = Array.from(document.querySelectorAll("#report-pr-table-body tr"));
    const clippingsCards = Array.from(document.querySelectorAll("#report-clippings-grid h5"));

    const smTitles = smTableRows.map(r => r.querySelector("strong")?.textContent).filter(Boolean);
    const prTitles = prTableRows.map(r => r.querySelector("strong")?.textContent).filter(Boolean);
    const clippingsTitles = clippingsCards.map(c => c.textContent).filter(Boolean);

    const totalActivitiesCount = smTitles.length + prTitles.length + clippingsTitles.length;
    if (totalActivitiesCount === 0) {
        alert("There are no activities listed in this report period to summarize.");
        return;
    }

    statusEl.style.display = "inline";
    statusEl.style.color = "var(--text-secondary)";
    statusEl.textContent = "⚡ Gemini is writing narrative executive summary...";
    
    try {
        let clientFullName = "RVNL";
        let prompt = "";

        if (state.activeClient === "iCode") {
            const repOrganic = document.getElementById("rep-stat-icode-organic").textContent;
            const repPaid = document.getElementById("rep-stat-icode-paid").textContent;
            const repPlano = document.getElementById("rep-stat-icode-plano").textContent;
            const repMurphy = document.getElementById("rep-stat-icode-murphy").textContent;
            const repRedmond = document.getElementById("rep-stat-icode-redmond").textContent;

            prompt = `
You are a senior PR director partner at Candour Communications.
Draft a professional, executive summary narrative paragraph (3-4 sentences, max 100 words) for our client iCode summarizing the work done in the report period "${periodText}".
The summary should highlight the overall output and key social campaign milestones across Plano, Murphy, and Redmond centers, with a positive, business-driven corporate tone.

Report metrics:
- Total Activities: ${totalActivitiesCount}
- Organic Campaigns: ${repOrganic} (Titles: ${smTitles.slice(0, 10).join(", ")})
- Paid Campaigns: ${repPaid}
- Plano Center Campaigns: ${repPlano}
- Murphy Center Campaigns: ${repMurphy}
- Redmond Center Campaigns: ${repRedmond}

Write ONLY the final paragraph. Do not write any greetings or explanations.
`;
        } else {
            clientFullName = getClientFullName(state.activeClient);

            const summaryHighlights = isPROnlyClient(state.activeClient)
                ? "overall output, press/PR coverages, and media distribution metrics"
                : state.activeClient === "Legrand"
                    ? "overall output, key social milestones, and press/PR coverages"
                    : state.activeClient === "Zoom"
                        ? "overall output, press/PR coverages, and media distribution metrics"
                        : "overall output, key social milestones, press/PR coverages, and collaterals delivered";

            let creativeMetricsPrompt = "";
            if (!isPROnlyClient(state.activeClient) && state.activeClient !== "Legrand") {
                creativeMetricsPrompt = `\n- Creative Collaterals: ${repCollateral} (Titles: ${clippingsTitles.slice(0, 10).join(", ")})`;
            }

            prompt = `
You are a senior PR director partner at Candour Communications.
Draft a professional, executive summary narrative paragraph (3-4 sentences, max 100 words) for our client ${clientFullName} summarizing the work done in the report period "${periodText}".
The summary should highlight the ${summaryHighlights}, with a positive, business-driven corporate tone.

Report metrics:
- Total Activities: ${totalActivitiesCount}
- Social Media Posts: ${repSm} (Titles: ${smTitles.slice(0, 10).join(", ")})
- PR Releases Issued: ${repPrReleases}
- PR Coverage Items: ${repPr} (Titles: ${prTitles.slice(0, 10).join(", ")})${creativeMetricsPrompt}

Write ONLY the final paragraph. Do not write any greetings or explanations.
`;
        }
        const summaryText = await callGemini(geminiKey, prompt);
        
        const textarea = document.getElementById("edit-report-narrative");
        const preview = document.getElementById("report-narrative-text");
        
        if (textarea) textarea.value = summaryText.trim();
        if (preview) preview.textContent = summaryText.trim();
        
        statusEl.textContent = "✓ Executive summary generated!";
        statusEl.style.color = "var(--accent-green)";
    } catch (e) {
        console.error(e);
        statusEl.textContent = "✗ Failed to generate narrative: " + e.message;
        statusEl.style.color = "var(--accent-red)";
    }
}
async function callGemini(apiKey, prompt) {
    if (!apiKey) {
        throw new Error("No Gemini API Key provided. Please enter and save your key in Settings.");
    }
    apiKey = apiKey.trim();
    if (apiKey.includes("•••")) {
        throw new Error("API key appears masked. Please re-enter your full Gemini API key in Settings.");
    }

    // Google AI Studio models available on v1beta
    const configs = [
        { version: "v1beta", model: "gemini-1.5-flash" },
        { version: "v1beta", model: "gemini-2.0-flash" },
        { version: "v1beta", model: "gemini-1.5-flash-8b" },
        { version: "v1beta", model: "gemini-1.5-pro" },
        { version: "v1beta", model: "gemini-2.0-flash-lite-preview-02-05" }
    ];
    
    let errors = [];
    
    for (const config of configs) {
        try {
            const url = `https://generativelanguage.googleapis.com/${config.version}/models/${config.model}:generateContent?key=${apiKey}`;
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                        maxOutputTokens: 500,
                        temperature: 0.7
                    }
                })
            });

            if (response.ok) {
                const data = await response.json();
                if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errText = await response.text();
                let cleanMsg = errText;
                try {
                    const parsed = JSON.parse(errText);
                    if (parsed.error && parsed.error.message) {
                        cleanMsg = `${config.model}: ${parsed.error.message}`;
                    }
                } catch (e) {}
                console.warn(`Gemini call failed for ${config.model} (${config.version}):`, cleanMsg);
                errors.push(cleanMsg);
            }
        } catch (err) {
            console.warn(`Gemini fetch error for ${config.model} (${config.version}):`, err);
            errors.push(`${config.model}: ${err.message}`);
        }
    }
    
    // Check if the errors indicate billing or quota issues
    const joinedErrors = errors.join("\n");
    if (joinedErrors.toLowerCase().includes("quota") || joinedErrors.toLowerCase().includes("credit") || joinedErrors.toLowerCase().includes("billing")) {
        throw new Error("Gemini account billing/credit issue: " + (errors[0] || "No credit balance on your Google account."));
    }
    
    throw new Error(errors[0] || "All Gemini model configurations failed.");
}

// Scan and migrate any historical base64 images to Cloud Storage to reclaim database space
async function migrateBase64ImagesToStorage() {
    const tasksToMigrate = state.tasks.filter(task => task.image && task.image.startsWith("data:image/"));
    if (tasksToMigrate.length === 0) return;
    
    console.log(`Starting migration of ${tasksToMigrate.length} base64 images to Cloud Storage...`);
    let updated = false;

    for (const task of tasksToMigrate) {
        try {
            await new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = async function() {
                    try {
                        let width = img.width;
                        let height = img.height;
                        const maxWidth = 800;
                        const maxHeight = 800;
                        
                        if (width > height) {
                            if (width > maxWidth) {
                                height = Math.round((height * maxWidth) / width);
                                width = maxWidth;
                            }
                        } else {
                            if (height > maxHeight) {
                                width = Math.round((width * maxHeight) / height);
                                height = maxHeight;
                            }
                        }
                        
                        const canvas = document.createElement('canvas');
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        
                        const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
                        const blob = dataURLtoBlob(compressedBase64);
                        
                        const uniqueFilename = `migrated_${task.id}.jpg`;
                        const storageRef = firebase.storage().ref().child(`task_images/${uniqueFilename}`);
                        const snapshot = await storageRef.put(blob);
                        const downloadURL = await snapshot.ref.getDownloadURL();
                        
                        task.image = downloadURL;
                        updated = true;
                        console.log(`Successfully migrated image for: ${task.title}`);
                        resolve();
                    } catch (innerErr) {
                        reject(innerErr);
                    }
                };
                img.onerror = function() {
                    reject(new Error("Image failed to load"));
                };
                img.src = task.image;
            });
        } catch (err) {
            console.error(`Failed to migrate image for task ${task.title}:`, err);
        }
    }

    if (updated) {
        // Save only the migrated tasks to prevent bulk collection overwrites
        for (const task of tasksToMigrate) {
            if (task.image && !task.image.startsWith("data:image/")) {
                await saveData(task);
            }
        }
        updateDashboard();
        renderTracker();
        console.log("Base64 images migration completed successfully!");
    }
}

// ====================================================
// DAILY BRIEFING & ACTIONABLE STRATEGY
// ====================================================

// Curated Database of Actual RVNL news & milestones for June 2026
const CURATED_NEWS = [
    {
        date: "2026-06-01",
        title: "RVNL bags prestigious domestic EPC contract worth ₹156.40 Crore from Eastern Railway for track doubling project",
        zone: "Eastern Railway",
        division: "Howrah Division",
        value: "₹156.40 Crore",
        type: "Track doubling and line capacity expansion",
        subType: "Track Doubling",
        desc: "laying of second/third line tracks, earthworks, and yard remodeling to eliminate high-density traffic bottlenecks",
        timeline: "540 days"
    },
    {
        date: "2026-06-02",
        title: "Kolkata Metro Orange Line trial runs between New Garia and Ruby completed successfully by RVNL engineering team",
        zone: "Kolkata Metro Rail Corporation",
        division: "Kolkata Metro Division",
        value: "₹280.00 Crore",
        type: "Metro viaduct and station construction",
        subType: "Metro Infrastructure",
        desc: "constructing elevated metro viaducts, stations, and track bed preparation to improve metropolitan commuter transit",
        timeline: "365 days"
    },
    {
        date: "2026-06-04",
        title: "RVNL shares reach record high of ₹422 on robust order book and Union budget infrastructure push",
        zone: "Ministry of Railways",
        division: "Corporate Office",
        value: "Market Milestone",
        type: "Railway growth and investment outlook",
        subType: "Corporate Branding",
        desc: "celebrating public confidence, investor trust, and market leadership in national infrastructure construction",
        timeline: "Ongoing"
    },
    {
        date: "2026-06-05",
        title: "RVNL commissions solar units at multiple stations on World Environment Day to achieve net-zero target",
        zone: "Northern Railway",
        division: "Delhi Division",
        value: "Green Initiative",
        type: "Railway track electrification and power supply",
        subType: "Overhead Electrification (OHE)",
        desc: "installation of solar panels and energy efficient overhead power systems to achieve 100% green traction",
        timeline: "180 days"
    },
    {
        date: "2026-06-06",
        title: "RVNL issues recruitment notification for Senior General Manager Civil and Project Managers",
        zone: "RVNL HR Department",
        division: "Corporate Division",
        value: "HR Hiring",
        type: "Organizational expansion and talent acquisition",
        subType: "Corporate Recruitment",
        desc: "recruiting top tier engineering talent to lead multi-billion rupee national execution projects",
        timeline: "90 days"
    },
    {
        date: "2026-06-08",
        title: "RVNL completes CSR initiative handing over new modern school building in SECR Bilaspur zone",
        zone: "South East Central Railway",
        division: "Bilaspur Division",
        value: "CSR Milestone",
        type: "Corporate Social Responsibility",
        subType: "CSR Infrastructure",
        desc: "constructing and dedicating modern educational buildings for local communities near project corridors",
        timeline: "270 days"
    },
    {
        date: "2026-06-09",
        title: "RVNL bags domestic EPC interlocking order worth ₹221.33 Crore from South East Central Railway",
        zone: "South East Central Railway",
        division: "Bilaspur Division",
        value: "₹221.33 Crore",
        type: "Signalling interlocking system modernization",
        subType: "Signalling & Interlocking",
        desc: "upgrading signaling services to electronic interlocking to enhance line capacity and optimize train safety",
        timeline: "730 days"
    },
    {
        date: "2026-06-10",
        title: "RVNL CMD announces strong quarterly performance highlights with 18% YoY revenue growth",
        zone: "Corporate Headquarters",
        division: "CMD Secretariat",
        value: "Q1 Performance",
        type: "Quarterly corporate performance and metrics overview",
        subType: "Financial Branding",
        desc: "reporting excellent execution pacing and year-on-year financial growth to stakeholders",
        timeline: "Ongoing"
    }
];

// ==========================================================================
// PR Monitor & Media Tracking Logic (TalentSprint - Daily temporary Tracker)
// ==========================================================================

const TALENTSPRINT_QUERIES = [
    { category: "Own News", q: "(TalentSprint OR LearnVantage OR \"Learn Vantage\") when:7d" },
    { category: "Accenture News", q: "Accenture when:7d" },
    
    // Context-bound query for Emeritus to block 'Professor Emeritus' false positives
    { category: "Competitor News", q: "((\"Emeritus\" AND (\"skilling\" OR \"course\" OR \"program\" OR \"education\" OR \"academy\" OR \"learning\" OR \"IIT\" OR \"IIM\" OR \"certif\")) OR Simplilearn OR \"Great Learning\" OR Upgrad) when:7d" },
    
    // Split Industry News to bypass rss2json's 10-item limit per query
    { category: "Industry News", q: "(\"AI-led skilling\" OR \"AI skilling\" OR \"AI skills\") when:7d" },
    { category: "Industry News", q: "(\"AI in schools\" OR \"AI education\" OR \"AI learning\" OR \"Agentic AI\") when:7d" },
    { category: "Industry News", q: "(\"workforce upskilling\" OR \"upskilling\" OR \"reskilling\" OR \"skilling\") when:7d" },
    { category: "Industry News", q: "(\"L&D\" OR \"executive education\" OR \"AI readiness\" OR \"AI ready\") when:7d" },
    
    // Split Partnering Institutions to bypass rss2json's 10-item limit per query & added acronyms
    { category: "Partnering Institutions", q: "(\"IIM Calcutta\" OR \"IIMC\" OR \"IIM Jammu\") when:7d" },
    { category: "Partnering Institutions", q: "(\"IIT Hyderabad\" OR \"IITH\" OR \"IIT Kanpur\" OR \"IITK\" OR \"IIT Madras\" OR \"IITM\") when:7d" },
    { category: "Partnering Institutions", q: "(\"IISc\" OR \"IISc Bangalore\" OR \"Indian Institute of Science\") when:7d" },
    { category: "Partnering Institutions", q: "(\"IIIT Hyderabad\" OR \"IIITH\" OR XLRI) when:7d" },
    
    // Direct domain-specific query to scrape niche press release and edtech portals
    { category: "Industry News", q: "(TalentSprint OR LearnVantage OR \"Learn Vantage\" OR \"Agentic AI\" OR skilling) AND (site:orissadiary.com OR site:indiaeducationdiary.in OR site:cxotoday.com OR site:indiascr.com OR site:smeplay.com) when:7d" }
];

const RVNL_QUERIES = [
    { category: "Own News", q: "(\"Rail Vikas Nigam Limited\" OR \"Rail Vikas Nigam\" OR RVNL OR \"Pradeep Gaur\" OR \"MP Singh\" OR \"Mritunjay Pratap Singh\" OR \"Saleem Ahmad\") when:7d" },
    { category: "Key Projects", q: "(\"Rishikesh-Karnaprayag\" OR \"New Pamban Bridge\" OR \"Vande Bharat manufacturing\" OR \"UTF Harbour\" OR \"TBM tunneling\" OR \"Navratna PSU\" OR \"Barddhaman Cable Stayed Bridge\") when:7d" },
    { category: "Key Projects", q: "(\"Kolkata Metro\" OR \"Purple Line\" OR \"Pink Line\" OR \"Orange Line\" OR \"Indore Metro\" OR \"Delhi Metro Phase IV\" OR \"Nagpur Metro\" OR \"Bengaluru Suburban\") when:7d" },
    { category: "Industry News", q: "(\"Railway infrastructure\" OR \"Metro rail projects\" OR \"Indian Railways\" OR \"Tunnel Boring Machines\" OR \"Railway electrification\" OR \"Urban mass transit\") when:7d" },
    { category: "Industry News", q: "(\"Infrastructure development\" OR \"High-speed rail India\" OR \"Multimodal logistics\" OR \"Rail signalling systems\" OR \"Rail cum Road Bridge\" OR \"Metro Projects\") when:7d" }
];

const DIRECT_BUSINESS_FEEDS = [
    { name: "Economic Times", url: "https://economictimes.indiatimes.com/rssfeedsdefault.cms" },
    { name: "Financial Express", url: "https://www.financialexpress.com/feed/" },
    { name: "Livemint", url: "https://www.livemint.com/rss/news" },
    { name: "HRKatha", url: "https://www.hrkatha.com/feed/" },
    { name: "YourStory", url: "https://yourstory.com/feed" }
];

function getPrTodayDateStr() {
    return new Date().toISOString().split('T')[0];
}

function prClearOldLocalBackup(client, todayDate) {
    try {
        let storageClient = client;
        if (storageClient === "Greenshine Solar") {
            storageClient = "Green Shine Solar";
        }
        const keysToRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && (key.startsWith(`pr_approved_${storageClient}_`) || key.startsWith(`pr_dismissed_${storageClient}_`))) {
                const parts = key.split('_');
                const keyDate = parts[parts.length - 1];
                if (keyDate !== todayDate) {
                    keysToRemove.push(key);
                }
            }
        }
        keysToRemove.forEach(k => localStorage.removeItem(k));
    } catch(e) {
        console.error("Local garbage collection failed", e);
    }
}

async function initPrMonitorTab() {
    const clientSpan = document.getElementById("pr-monitor-client-name");
    if (clientSpan) clientSpan.textContent = state.activeClient;

    const toggleBtn = document.getElementById("pr-toggle-manual-form");
    const manualForm = document.getElementById("pr-manual-entry-form");
    const cancelBtn = document.getElementById("pr-cancel-manual-btn");
    const saveBtn = document.getElementById("pr-save-manual-btn");
    const fetchBtn = document.getElementById("pr-fetch-mentions-btn");
    const emailBtn = document.getElementById("pr-email-digest-btn");
    const pdfBtn = document.getElementById("pr-pdf-btn");

    if (!state.prListenersAttached) {
        state.prListenersAttached = true;
        
        toggleBtn.addEventListener("click", () => {
            manualForm.classList.toggle("hidden");
        });
        
        cancelBtn.addEventListener("click", () => {
            manualForm.classList.add("hidden");
            clearManualPrForm();
        });
        
        saveBtn.addEventListener("click", saveManualPrMention);
        fetchBtn.addEventListener("click", fetchOnlineMentions);
        emailBtn.addEventListener("click", generateEmailDigest);
        if (pdfBtn) pdfBtn.addEventListener("click", downloadPrPdf);
        
        const dateInput = document.getElementById("manual-pr-date");
        if (dateInput) dateInput.value = getPrTodayDateStr();
    }
    
    // Dynamically set category dropdown options
    const categorySelect = document.getElementById("manual-pr-category");
    if (categorySelect) {
        if (state.activeClient === "RVNL") {
            categorySelect.innerHTML = `
                <option value="Own News">Own News</option>
                <option value="Key Projects">Key Projects</option>
                <option value="Industry News">Industry News</option>
            `;
        } else {
            categorySelect.innerHTML = `
                <option value="Own News">Own News</option>
                <option value="Accenture News">Accenture News</option>
                <option value="Competitor News">Competitor News</option>
                <option value="Industry News">Industry / Sector News</option>
                <option value="Partnering Institutions">Partnering Institutions</option>
            `;
        }
    }
    
    // Automatic Daily Garbage Collection & Load for active client
    const todayDate = getPrTodayDateStr();
    prClearOldLocalBackup(state.activeClient, todayDate);

    let storageClientKey = state.activeClient;
    if (storageClientKey === "Greenshine Solar") {
        storageClientKey = "Green Shine Solar";
    }
    
    // Load and clean rolling 7-day seen links memory
    try {
        // One-time migration/fix: clear old seen links to allow fresh test fetch
        if (localStorage.getItem(`pr_seen_links_migration_v4`) !== 'done') {
            localStorage.removeItem(`pr_seen_links_${storageClientKey}`);
            localStorage.setItem(`pr_seen_links_migration_v4`, 'done');
        }
        
        const seenRaw = localStorage.getItem(`pr_seen_links_${storageClientKey}`);
        state.prSeenLinks = seenRaw ? JSON.parse(seenRaw) : [];
        const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
        state.prSeenLinks = state.prSeenLinks.filter(x => x.addedAt > sevenDaysAgo);
        localStorage.setItem(`pr_seen_links_${storageClientKey}`, JSON.stringify(state.prSeenLinks));
    } catch(e) {
        console.error("Seen links collection error:", e);
    }
    
    // Load daily approved/dismissed coverage from LocalStorage
    try {
        let storageClientKey = state.activeClient;
        if (storageClientKey === "Greenshine Solar") {
            storageClientKey = "Green Shine Solar";
        }

        const approvedRaw = localStorage.getItem(`pr_approved_${storageClientKey}_${todayDate}`);
        state.prCoverage = approvedRaw ? JSON.parse(approvedRaw) : [];
        
        // Keep articles from today or yesterday to prevent morning scan gaps
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayDateStr = yesterday.toISOString().split('T')[0];
        
        state.prCoverage = state.prCoverage.filter(item => item.date === todayDate || item.date === yesterdayDateStr);
        localStorage.setItem(`pr_approved_${storageClientKey}_${todayDate}`, JSON.stringify(state.prCoverage));
        
        const dismissedRaw = localStorage.getItem(`pr_dismissed_${storageClientKey}_${todayDate}`);
        state.prDismissed = dismissedRaw ? JSON.parse(dismissedRaw) : [];
    } catch(e) {
        state.prCoverage = [];
        state.prDismissed = [];
    }
    
    // Reset status label on tab switch
    const prInboxStatus = document.getElementById("pr-inbox-status");
    if (prInboxStatus) prInboxStatus.textContent = "Awaiting scan";
    
    renderPrCoverageLog();
    updatePrStats();
}

function saveManualPrMention() {
    const title = document.getElementById("manual-pr-title").value.trim();
    const outlet = document.getElementById("manual-pr-outlet").value.trim();
    const date = document.getElementById("manual-pr-date").value;
    const category = document.getElementById("manual-pr-category").value;
    const link = document.getElementById("manual-pr-link").value.trim();
    
    if (!title || !outlet || !date) {
        showToast("⚠️ Missing Fields", "Please fill in all required fields (Headline, Publication, Date).", 3000);
        return;
    }
    
    const todayDate = getPrTodayDateStr();
    const item = {
        id: 'manual_' + Date.now(),
        client: state.activeClient,
        title,
        outlet,
        date,
        category,
        sentiment: detectSentiment(title, ""),
        link,
        type: link ? "Online" : "Print",
        createdAt: Date.now()
    };
    
    let storageClientKey = state.activeClient;
    if (storageClientKey === "Greenshine Solar") {
        storageClientKey = "Green Shine Solar";
    }

    state.prCoverage.push(item);
    localStorage.setItem(`pr_approved_${storageClientKey}_${todayDate}`, JSON.stringify(state.prCoverage));
    
    // Save to rolling seen list
    try {
        const seenRaw = localStorage.getItem(`pr_seen_links_${storageClientKey}`);
        const seenLinks = seenRaw ? JSON.parse(seenRaw) : [];
        seenLinks.push({ url: link || title, addedAt: Date.now() });
        localStorage.setItem(`pr_seen_links_${storageClientKey}`, JSON.stringify(seenLinks));
    } catch(e){}
    
    showToast("✅ Logged", "Offline/Print mention logged successfully.", 3000);
    document.getElementById("pr-manual-entry-form").classList.add("hidden");
    clearManualPrForm();
    
    renderPrCoverageLog();
    updatePrStats();
}

function detectSentiment(title, snippet) {
    const text = (title + " " + snippet).toLowerCase();
    const positiveWords = [
        "launch", "introduces", "introduce", "partnership", "partner", "collaborate", "collaboration",
        "future-ready", "excellence", "success", "innovative", "growth", "milestone", "expand", 
        "empower", "skilling", "upskill", "leader", "award", "highlight", "perform", "announces", 
        "education initiative", "advances", "programmes with", "celebrates", "upskilling"
    ];
    const negativeWords = [
        "fail", "loss", "decline", "crisis", "drop", "investigation", "fine", "lawsuit", 
        "scam", "deficit", "scandal", "criticize", "complaint", "protest"
    ];
    let score = 0;
    positiveWords.forEach(w => {
        if (text.includes(w)) score++;
    });
    negativeWords.forEach(w => {
        if (text.includes(w)) score--;
    });
    if (score > 0) return "Positive";
    if (score < 0) return "Negative";
    return "Neutral";
}

function clearManualPrForm() {
    document.getElementById("manual-pr-title").value = "";
    document.getElementById("manual-pr-outlet").value = "";
    document.getElementById("manual-pr-date").value = getPrTodayDateStr();
    document.getElementById("manual-pr-link").value = "";
}

function getProxyUrl(targetUrl) {
    return `/api/proxy?url=${encodeURIComponent(targetUrl)}`;
}

function isArticleRelevant(art) {
    const title = art.title.toLowerCase();
    const snippet = art.snippet.toLowerCase();
    const combined = title + " " + snippet;
    
    // Blacklist of noisy/junk keywords
    const blacklist = [
        "obituary", "funeral", "death", "obituaries", "passed away", "tribute to", 
        "sports", "soccer", "goal", "league", "match", "vs.", "football", "cricket", "olympics",
        "theft", "stolen", "gold stolen", "jewellery stolen", "arrested", "robbery", "scam", "accused", "fraud", "court order",
        "political", "election", "voter", "voters", "petition against", "protest", "strike"
    ];
    
    if (blacklist.some(word => combined.includes(word))) {
        return false;
    }
    
    if (state.activeClient === "RVNL") {
        const mentionsBrand = combined.includes("rvnl") || combined.includes("rail vikas") || combined.includes("pradeep gaur") || combined.includes("mp singh") || combined.includes("mritunjay pratap singh") || combined.includes("mritunjay pratap") || combined.includes("saleem ahmad");
        
        if (art.category === "Own News") {
            return mentionsBrand;
        }
        
        if (art.category === "Industry News" || art.category === "Key Projects") {
            const rvnlKeywords = [
                "rishikesh", "karnaprayag", "pamban", "vande bharat", "utf harbour", "tunnel boring", 
                "navratna", "barddhaman", "railway infrastructure", "metro rail", "mass transit", 
                "high-speed rail", "multimodal logistics", "railway electrification", "solar energy", 
                "carbon emission", "power transmission", "rail signalling", "train yard", 
                "bridge construction", "rail bridge", "metro project", "kolkata metro", "purple line", 
                "pink line", "orange line", "indore metro", "delhi metro", "nagpur metro", "bengaluru suburban"
            ];
            const hasProjectKeyword = rvnlKeywords.some(word => combined.includes(word));
            return mentionsBrand && hasProjectKeyword;
        }
        
        return mentionsBrand;
    }

    // Strict skilling/edtech relevance filter for non-brand categories
    if (art.category === "Partnering Institutions" || art.category === "Industry News" || art.category === "Competitor News") {
        const skillingKeywords = [
            "skilling", "upskill", "reskill", "skills", "skill ", " l&d ", "learning", 
            "training", "education", "course", "program", "certif", "degree", "academy",
            "partnership", "collaborat", "launch", "co-create", "mou", "agreement", "fintech",
            "placement", "hiring", "job", "career", "exec", "agentic ai", "ai skills", "ai readiness"
        ];
        return skillingKeywords.some(word => combined.includes(word));
    }
    
    return true;
}

async function fetchGoogleNewsRss(query) {
    try {
        const rssUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-IN&gl=IN&ceid=IN:en&t=${Date.now()}`;
        const proxyUrl = getProxyUrl(rssUrl);
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 12000);
        
        const res = await fetch(proxyUrl, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (!res.ok) return [];
        const xmlText = await res.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "text/xml");
        const parserError = xmlDoc.getElementsByTagName("parsererror");
        if (parserError.length > 0) return [];
        const items = Array.from(xmlDoc.getElementsByTagName("item"));
        return items.map(item => {
            const title = item.getElementsByTagName("title")[0]?.textContent || "";
            const link = item.getElementsByTagName("link")[0]?.textContent || "";
            const pubDate = item.getElementsByTagName("pubDate")[0]?.textContent || "";
            const description = item.getElementsByTagName("description")[0]?.textContent || "";
            return { title, link, pubDate, description };
        });
    } catch (e) {
        console.warn("fetchGoogleNewsRss failed:", e);
        return [];
    }
}

async function fetchOnlineMentions() {
    const fetchBtn = document.getElementById("pr-fetch-mentions-btn");
    if (fetchBtn) {
        fetchBtn.disabled = true;
        fetchBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Scanning...`;
    }
    
    const status = document.getElementById("pr-inbox-status");
    const logContainer = document.getElementById("pr-coverage-log");
    
    // Render the beautiful 6-second progress bar scanner container
    logContainer.innerHTML = `
        <div style="text-align: center; padding: 60px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <i class="fa-solid fa-circle-notch fa-spin" style="font-size: 32px; color: var(--accent-blue); margin-bottom: 16px;"></i>
            <div style="font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 8px;">Scanning global media database...</div>
            <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 20px;">Fetching latest press clippings and outlet publications</div>
            <div style="width: 250px; height: 6px; background: rgba(255, 255, 255, 0.05); border-radius: 3px; overflow: hidden; position: relative;">
                <div id="pr-scan-progress-bar" style="width: 0%; height: 100%; background: linear-gradient(90deg, #3b82f6, #8b5cf6); border-radius: 3px; transition: width 6s linear;"></div>
            </div>
        </div>
    `;
    
    if (status) status.textContent = "(Scanning...)";
    
    // Trigger progress animation
    setTimeout(() => {
        const progBar = document.getElementById("pr-scan-progress-bar");
        if (progBar) progBar.style.width = "100%";
    }, 50);
    
    // Run fetch in background in parallel with timeouts
    // Run fetch in background in parallel with paced batching to avoid proxy rate-limits
    const fetchPromise = (async () => {
        const directDebug = [];
        
        // Execute Google News queries in batches of 3, and direct feeds sequentially in parallel
        const [googleNewsResults, directFeedsResults] = await Promise.all([
            (async () => {
                const results = [];
                const batchSize = 3;
                const activeQueries = state.activeClient === "RVNL" ? RVNL_QUERIES : TALENTSPRINT_QUERIES;
                for (let i = 0; i < activeQueries.length; i += batchSize) {
                    const batch = activeQueries.slice(i, i + batchSize);
                    const batchPromises = batch.map(async (queryObj) => {
                        try {
                            const items = await fetchGoogleNewsRss(queryObj.q);
                            return items.map(item => {
                                const titleStr = item.title;
                                const link = item.link;
                                const pubDate = item.pubDate;
                                const desc = item.description;
                                
                                const tmp = document.createElement("DIV");
                                tmp.innerHTML = desc;
                                const snippet = tmp.textContent || tmp.innerText || "";
                                
                                let cleanTitle = titleStr;
                                let parsedSource = "Online News";
                                const sourceIdx = titleStr.lastIndexOf(" - ");
                                if (sourceIdx !== -1) {
                                    cleanTitle = titleStr.substring(0, sourceIdx).trim();
                                    parsedSource = titleStr.substring(sourceIdx + 3).trim();
                                }
                                
                                let displayDate = pubDate;
                                try {
                                    const d = new Date(pubDate);
                                    displayDate = d.toISOString().split('T')[0];
                                } catch(e){}
                                
                                return {
                                    title: cleanTitle,
                                    outlet: parsedSource,
                                    date: displayDate,
                                    link,
                                    snippet,
                                    category: queryObj.category
                                };
                            }).filter(isArticleRelevant);
                        } catch (err) {
                            console.error("AllOrigins RSS fetch failed for query:", queryObj.q, err);
                            return [];
                        }
                    });
                    
                    const batchResults = await Promise.all(batchPromises);
                    results.push(...batchResults.flat());
                    
                    if (i + batchSize < activeQueries.length) {
                        // 1.2s delay between batches to stay under limits
                        await new Promise(resolve => setTimeout(resolve, 1200));
                    }
                }
                return results;
            })(),
            (async () => {
                const directResults = [];
                for (const feedObj of DIRECT_BUSINESS_FEEDS) {
                    const statusLog = { name: feedObj.name, success: false, url: feedObj.url };
                    try {
                        const controller = new AbortController();
                        const timeoutId = setTimeout(() => controller.abort(), 8000);
                        
                        const feedUrlWithBuster = feedObj.url + (feedObj.url.includes('?') ? '&' : '?') + 't=' + Date.now();
                        const res = await fetch(getProxyUrl(feedUrlWithBuster), {
                            signal: controller.signal
                        });
                        clearTimeout(timeoutId);
                        
                        statusLog.httpStatus = res.status;
                        if (res.ok) {
                            const xmlText = await res.text();
                            statusLog.xmlLength = xmlText.length;
                            
                            const parser = new DOMParser();
                            const xmlDoc = parser.parseFromString(xmlText, "text/xml");
                            const parserError = xmlDoc.getElementsByTagName("parsererror");
                            if (parserError.length > 0) {
                                statusLog.apiError = "XML parsing error: " + parserError[0].textContent;
                            } else {
                                const items = Array.from(xmlDoc.getElementsByTagName("item"));
                                statusLog.itemCount = items.length;
                                statusLog.success = true;
                                let matchedCount = 0;
                                
                                items.forEach(item => {
                                    const title = item.getElementsByTagName("title")[0]?.textContent || "";
                                    const link = item.getElementsByTagName("link")[0]?.textContent || "";
                                    const pubDate = item.getElementsByTagName("pubDate")[0]?.textContent || item.getElementsByTagName("pubdate")[0]?.textContent || "";
                                    const desc = item.getElementsByTagName("description")[0]?.textContent || "";
                                    
                                    const tmp = document.createElement("DIV");
                                    tmp.innerHTML = desc;
                                    const snippet = tmp.textContent || tmp.innerText || "";
                                    
                                    const combinedText = (title + " " + snippet).toLowerCase();
                                    let category = null;
                                    
                                    if (state.activeClient === "RVNL") {
                                        if (combinedText.includes("rvnl") || combinedText.includes("rail vikas") || combinedText.includes("pradeep gaur") || combinedText.includes("mp singh")) {
                                            category = "Own News";
                                        } else if (combinedText.includes("rishikesh-karnaprayag") || combinedText.includes("rishikesh karnaprayag") || combinedText.includes("pamban bridge") || combinedText.includes("vande bharat") || combinedText.includes("utf harbour") || combinedText.includes("navratna") || combinedText.includes("barddhaman") || combinedText.includes("tbm tunnel")) {
                                            category = "Key Projects";
                                        } else if (combinedText.includes("railway") || combinedText.includes("metro rail") || combinedText.includes("tunnel boring") || combinedText.includes("electrification") || combinedText.includes("mass transit") || combinedText.includes("infrastructure") || combinedText.includes("high-speed rail") || combinedText.includes("logistics") || combinedText.includes("signalling") || combinedText.includes("rail bridge") || combinedText.includes("metro project")) {
                                            category = "Industry News";
                                        }
                                    } else {
                                        if (combinedText.includes("talentsprint") || combinedText.includes("learnvantage") || combinedText.includes("learn vantage")) {
                                            category = "Own News";
                                        } else if (combinedText.includes("accenture")) {
                                            category = "Accenture News";
                                        } else if (combinedText.includes("simplilearn") || combinedText.includes("great learning") || (combinedText.includes("upgrad") && !combinedText.includes("upgrade")) || (combinedText.includes("emeritus") && (combinedText.includes("skilling") || combinedText.includes("course") || combinedText.includes("program")))) {
                                            category = "Competitor News";
                                        } else if (combinedText.includes("skilling") || combinedText.includes("reskilling") || combinedText.includes("upskilling") || combinedText.includes("skill") || combinedText.includes("skills") || combinedText.includes("agentic ai") || combinedText.includes("ai skills") || combinedText.includes("ai readiness")) {
                                            category = "Industry News";
                                        }
                                    }
                                    
                                    if (category) {
                                        matchedCount++;
                                        let displayDate = pubDate;
                                        try {
                                            const d = new Date(pubDate);
                                            displayDate = d.toISOString().split('T')[0];
                                        } catch(e){}
                                        
                                        const artItem = {
                                            title,
                                            outlet: feedObj.name,
                                            date: displayDate,
                                            link,
                                            snippet,
                                            category
                                        };
                                        if (isArticleRelevant(artItem)) {
                                            directResults.push(artItem);
                                        }
                                    }
                                });
                                statusLog.matchedCount = matchedCount;
                            }
                        } else {
                            statusLog.apiError = "HTTP response not ok";
                        }
                    } catch (err) {
                        statusLog.error = err.message || err.toString();
                        console.warn(`Direct feed fetch failed for ${feedObj.name}:`, err);
                    }
                    directDebug.push(statusLog);
                    // 500ms sleep to be safe from rate limits and proxy blocks
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
                return directResults;
            })()
        ]);
        
        return {
            allArticles: googleNewsResults.concat(directFeedsResults),
            directDebug
        };
    })();
    
    // Wait for the 6-second timer AND the fetch request to finish
    const [fetchResult] = await Promise.all([
        fetchPromise,
        new Promise(resolve => setTimeout(resolve, 6000))
    ]);
    
    const allArticles = fetchResult ? fetchResult.allArticles : [];
    const directFeedsDebug = fetchResult ? fetchResult.directDebug : [];
    
    const todayDate = getPrTodayDateStr();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayDate = yesterday.toISOString().split('T')[0];
    
    // Retrieve seen links list
    let seenLinksRaw = localStorage.getItem(`pr_seen_links_${state.activeClient}`);
    let seenLinks = seenLinksRaw ? JSON.parse(seenLinksRaw) : [];
    const seenUrls = new Set(seenLinks.map(x => x.url));
    
    // De-duplicate and filter strictly to today's or yesterday's news, excluding seen links
    const seen = new Set();
    const todaysArticles = allArticles.filter(art => {
        const key = art.link || art.title;
        if (seen.has(key)) return false;
        seen.add(key);
        
        const isRecent = art.date === todayDate || art.date === yesterdayDate;
        const isNew = !seenUrls.has(key);
        return isRecent && isNew;
    });
    
    todaysArticles.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Inject diagnostic logging
    try {
        const debugInfo = {
            scanTime: new Date().toISOString(),
            todayDate,
            yesterdayDate,
            directFeedsDiagnostics: directFeedsDebug,
            totalFetched: allArticles.length,
            itemsFetched: allArticles.map(a => ({ title: a.title, outlet: a.outlet, date: a.date, category: a.category, link: a.link })),
            todaysArticlesCount: todaysArticles.length,
            todaysArticlesList: todaysArticles.map(a => ({ title: a.title, date: a.date, link: a.link })),
            seenUrlsCount: seenUrls.size,
            seenUrlsList: Array.from(seenUrls)
        };
        localStorage.setItem('pr_scan_debug', JSON.stringify(debugInfo, null, 2));
    } catch(e) {
        console.error("Failed to write pr_scan_debug", e);
    }
    
    let loggedCount = 0;
    let updatedCount = 0;
    
    todaysArticles.forEach((art, index) => {
        const existing = state.prCoverage.find(x => (x.link && x.link === art.link) || x.title === art.title);
        if (existing) {
            // Self-heal existing items in log that have placeholder 'Online News'
            if (existing.outlet === "Online News" && art.outlet !== "Online News") {
                existing.outlet = art.outlet;
                updatedCount++;
            }
        } else {
            const payload = {
                id: 'online_' + Date.now() + '_' + index,
                client: state.activeClient,
                title: art.title,
                outlet: art.outlet,
                date: art.date,
                category: art.category,
                link: art.link,
                type: "Online",
                createdAt: Date.now()
            };
            state.prCoverage.push(payload);
            
            seenLinks.push({ url: art.link || art.title, addedAt: Date.now() });
            loggedCount++;
        }
    });
    
    if (loggedCount > 0 || updatedCount > 0) {
        let storageClientKey = state.activeClient;
        if (storageClientKey === "Greenshine Solar") {
            storageClientKey = "Green Shine Solar";
        }
        localStorage.setItem(`pr_approved_${storageClientKey}_${todayDate}`, JSON.stringify(state.prCoverage));
        localStorage.setItem(`pr_seen_links_${storageClientKey}`, JSON.stringify(seenLinks));
        showToast("✅ Scan Complete", `Automatically logged ${loggedCount} new mentions and updated ${updatedCount} publications.`, 4000);
    } else {
        showToast("ℹ️ Scan Complete", "No new mentions found since last scan.", 3000);
    }
    
    if (fetchBtn) {
        fetchBtn.disabled = false;
        fetchBtn.innerHTML = `<i class="fa-solid fa-arrows-rotate"></i> Fetch Online Mentions`;
    }
    
    if (status) status.textContent = `Scan complete. Logged ${loggedCount} new entries today.`;
    renderPrCoverageLog();
    updatePrStats();
}

function formatPrDate(dStr) {
    if (!dStr) return "";
    const parts = dStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dStr;
}

function renderPrCoverageLog() {
    const logContainer = document.getElementById("pr-coverage-log");
    const items = state.prCoverage || [];
    
    if (items.length === 0) {
        logContainer.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 40px 0;">No approved articles logged for today yet.</p>`;
        return;
    }
    const categoryOrder = state.activeClient === "RVNL" 
        ? ["Own News", "Key Projects", "Industry News"] 
        : ["Own News", "Accenture News", "Competitor News", "Industry News", "Partnering Institutions"];
    
    const grouped = {};
    categoryOrder.forEach(cat => {
        grouped[cat] = [];
    });
    items.forEach(item => {
        const cat = item.category || "Industry News";
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(item);
    });
    
    logContainer.innerHTML = "";
    
    categoryOrder.forEach(cat => {
        const catItems = grouped[cat];
        if (catItems.length === 0) return;
        
        catItems.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        const header = document.createElement("div");
        header.className = "pr-category-section-header";
        header.style.cssText = `
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            color: ${getPrCategoryColor(cat)};
            margin: 24px 0 12px 0;
            padding-bottom: 6px;
            border-bottom: 1px dashed var(--border-color);
            display: flex;
            align-items: center;
            gap: 6px;
        `;
        header.innerHTML = `<span style="width: 6px; height: 6px; border-radius: 50%; background-color: ${getPrCategoryColor(cat)};"></span> ${cat}`;
        logContainer.appendChild(header);
        
        catItems.forEach(item => {
            const card = document.createElement("div");
            card.className = "mention-card";
            card.style.borderLeft = `4px solid ${getPrCategoryColor(item.category)}`;
            
            card.innerHTML = `
                <div class="mention-header">
                    <span class="mention-outlet" style="color: ${getPrCategoryColor(item.category)}"><strong>Publication:</strong> ${item.outlet}</span>
                    <span class="mention-date">${formatPrDate(item.date)}</span>
                </div>
                ${item.link ? `<a href="${item.link}" target="_blank" class="mention-title">${item.title}</a>` : `<div class="mention-title">${item.title}</div>`}
                ${item.snippet ? `<p class="mention-snippet" style="margin-top: 6px; font-size: 12px; color: var(--text-muted); line-height: 1.4;">${item.snippet}</p>` : ''}
                <div class="mention-footer" style="align-items: center; justify-content: space-between; width: 100%; margin-top: 8px;">
                    <span class="mention-category-badge">${item.category} (${item.type === 'Online' ? 'Online Web' : 'Print'})</span>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button class="btn btn-secondary btn-sm" style="color: var(--accent-red); padding: 2px 8px;" onclick="deletePrMention('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
            logContainer.appendChild(card);
        });
    });
}

function getPrCategoryColor(cat) {
    if (cat === "Own News") return "var(--accent-blue)";
    if (cat === "Accenture News" || cat === "Key Projects") return "var(--accent-purple)";
    if (cat === "Competitor News" || cat === "Industry News") return "var(--accent-amber)";
    return "var(--accent-green)";
}

window.deletePrMention = function(id) {
    if (!confirm("Are you sure you want to delete this daily coverage entry?")) return;
    const todayDate = getPrTodayDateStr();
    
    let storageClientKey = state.activeClient;
    if (storageClientKey === "Greenshine Solar") {
        storageClientKey = "Green Shine Solar";
    }
    
    const itemToDelete = state.prCoverage.find(x => x.id === id);
    state.prCoverage = state.prCoverage.filter(x => x.id !== id);
    localStorage.setItem(`pr_approved_${storageClientKey}_${todayDate}`, JSON.stringify(state.prCoverage));
    
    if (itemToDelete) {
        try {
            const seenRaw = localStorage.getItem(`pr_seen_links_${storageClientKey}`);
            let seenLinks = seenRaw ? JSON.parse(seenRaw) : [];
            const urlToRemove = itemToDelete.link || itemToDelete.title;
            seenLinks = seenLinks.filter(x => x.url !== urlToRemove);
            localStorage.setItem(`pr_seen_links_${storageClientKey}`, JSON.stringify(seenLinks));
        } catch(e){}
    }
    
    renderPrCoverageLog();
    updatePrStats();
};

function updatePrStats() {
    const items = state.prCoverage || [];
    let own = 0, accenture = 0, competitors = 0, industry = 0;
    
    items.forEach(x => {
        if (x.category === "Own News") own++;
        else if (x.category === "Accenture News" || x.category === "Key Projects") accenture++;
        else if (x.category === "Competitor News" || x.category === "Industry News") competitors++;
        else industry++;
    });
    
    const statCards = document.querySelectorAll(".pr-monitor-stats .pr-stat-card");
    const titleAccenture = statCards[1]?.querySelector("h3");
    const titleCompetitors = statCards[2]?.querySelector("h3");
    const titleIndustry = statCards[3]?.querySelector("h3");
    
    if (state.activeClient === "RVNL") {
        if (statCards[1]) statCards[1].style.display = "";
        if (statCards[2]) statCards[2].style.display = "";
        if (statCards[3]) statCards[3].style.display = "none";
        
        if (titleAccenture) titleAccenture.textContent = "Key Projects";
        if (titleCompetitors) titleCompetitors.textContent = "Industry News";
    } else {
        if (statCards[1]) statCards[1].style.display = "";
        if (statCards[2]) statCards[2].style.display = "";
        if (statCards[3]) statCards[3].style.display = "";
        
        if (titleAccenture) titleAccenture.textContent = "Accenture News";
        if (titleCompetitors) titleCompetitors.textContent = "Competitors";
        if (titleIndustry) titleIndustry.textContent = "Partners & Industry";
    }
    
    document.getElementById("pr-stat-own").textContent = own;
    document.getElementById("pr-stat-accenture").textContent = accenture;
    document.getElementById("pr-stat-competitors").textContent = competitors;
    document.getElementById("pr-stat-industry").textContent = industry;
}

function generateEmailDigest() {
    const items = state.prCoverage || [];
    if (items.length === 0) {
        showToast("⚠️ Empty Log", "Please approve or log some news articles before sending the digest.", 3000);
        return;
    }
    
    const grouped = {};
    items.forEach(x => {
        if (!grouped[x.category]) grouped[x.category] = [];
        grouped[x.category].push(x);
    });
    
    // Plain Text Version
    let plainText = `${state.activeClient} Media Coverage Summary\n\n`;
    
    // Rich HTML Version with Table
    let htmlContent = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1e293b; max-width: 800px; line-height: 1.6; padding: 10px;">
            <h2 style="color: #1e3a8a; font-family: 'Segoe UI', Arial, sans-serif; margin: 0 0 4px 0;">${state.activeClient}</h2>
            <h3 style="color: #475569; margin: 0 0 16px 0; font-weight: normal; font-size: 16px;">Daily Media Monitor (${new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })})</h3>
            <table style="width: 100%; border-collapse: collapse; margin-top: 15px; border: 1px solid #cbd5e1; font-size: 13px;">
                <thead>
                    <tr style="background-color: #5b21b6; color: #ffffff; font-weight: bold; text-align: left;">
                        <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: center; width: 15%;">Article Date</th>
                        <th style="padding: 10px; border: 1px solid #cbd5e1; width: 50%;">Headline</th>
                        <th style="padding: 10px; border: 1px solid #cbd5e1; width: 20%;">Publication</th>
                        <th style="padding: 10px; border: 1px solid #cbd5e1; text-align: center; width: 15%;">Edition</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    const categories = state.activeClient === "RVNL" 
        ? ["Own News", "Key Projects", "Industry News"] 
        : ["Own News", "Accenture News", "Competitor News", "Industry News", "Partnering Institutions"];
    
    categories.forEach(cat => {
        if (grouped[cat] && grouped[cat].length > 0) {
            plainText += `=== ${cat.toUpperCase()} ===\n`;
            
            // Render Category Header Row
            htmlContent += `
                <tr style="background-color: #f1f5f9; font-weight: bold; color: #1e3a8a;">
                    <td colspan="4" style="padding: 8px 10px; border: 1px solid #cbd5e1; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px;">${cat}</td>
                </tr>
            `;
            
            grouped[cat].forEach(art => {
                plainText += `- [${art.outlet}] ${art.title}\n`;
                if (art.link) plainText += `  Link: ${art.link}\n`;
                plainText += `  Date: ${art.date}\n\n`;
                
                const displayDate = formatPrDate(art.date);
                const displayEdition = art.type === 'Online' ? 'Online Web' : 'Print';
                const publicationCell = art.link 
                    ? `<a href="${art.link}" target="_blank" style="color: #2563eb; text-decoration: underline; font-weight: 500;">${art.outlet}</a>`
                    : art.outlet;
                
                htmlContent += `
                    <tr style="color: #334155;">
                        <td style="padding: 10px; border: 1px solid #cbd5e1; text-align: center; vertical-align: top;">${displayDate}</td>
                        <td style="padding: 10px; border: 1px solid #cbd5e1; vertical-align: top;">
                            <strong style="color: #0f172a; display: block; margin-bottom: 4px;">${art.title}</strong>
                            ${art.snippet ? `<span style="font-size: 12px; color: #64748b; display: block; line-height: 1.4;">${art.snippet}</span>` : ''}
                        </td>
                        <td style="padding: 10px; border: 1px solid #cbd5e1; vertical-align: top;">${publicationCell}</td>
                        <td style="padding: 10px; border: 1px solid #cbd5e1; text-align: center; vertical-align: top;">${displayEdition}</td>
                    </tr>
                `;
            });
            
            plainText += `\n`;
        }
    });
    
    htmlContent += `
                </tbody>
            </table>
            <div style="font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 8px; margin-top: 20px;">
                Generated via Candour Communications PR Tracking Portal
            </div>
        </div>
    `;
    
    // Copy both plain text and HTML to clipboard
    try {
        const blobHtml = new Blob([htmlContent], { type: "text/html" });
        const blobText = new Blob([plainText], { type: "text/plain" });
        const data = [new ClipboardItem({
            "text/html": blobHtml,
            "text/plain": blobText
        })];
        
        navigator.clipboard.write(data).then(() => {
            showToast("📋 Table Briefing Copied!", "A beautifully formatted Outlook email draft has been copied to your clipboard. Simply open Outlook and press Ctrl+V to paste!", 6000);
        }).catch(err => {
            console.error("Rich clipboard copy failed, falling back to plain text", err);
            navigator.clipboard.writeText(plainText).then(() => {
                showToast("📋 Plain Text Copied!", "Copied summary to clipboard. Open Outlook and paste (Ctrl+V).", 5000);
            });
        });
    } catch (e) {
        console.error("ClipboardItem not supported, falling back to plain text", e);
        navigator.clipboard.writeText(plainText).then(() => {
            showToast("📋 Plain Text Copied!", "Copied summary to clipboard. Open Outlook and paste (Ctrl+V).", 5000);
        });
    }
}

function downloadPrPdf() {
    const items = state.prCoverage || [];
    if (items.length === 0) {
        showToast("⚠️ Empty Log", "Please approve or log some news articles before downloading the PDF.", 3000);
        return;
    }
    
    const grouped = {};
    items.forEach(x => {
        if (!grouped[x.category]) grouped[x.category] = [];
        grouped[x.category].push(x);
    });
    
    const todayStr = new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${state.activeClient} Media Coverage - ${todayStr}</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Arial, sans-serif;
                    color: #1e293b;
                    padding: 40px;
                    line-height: 1.5;
                }
                .header {
                    border-bottom: 2px solid #5b21b6;
                    padding-bottom: 15px;
                    margin-bottom: 25px;
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                }
                .header h1 {
                    font-size: 26px;
                    margin: 0;
                    color: #0f172a;
                    font-weight: 700;
                }
                .header .date {
                    font-size: 14px;
                    color: #64748b;
                    font-weight: 600;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 15px;
                    border: 1px solid #cbd5e1;
                    font-size: 13px;
                }
                th {
                    background-color: #5b21b6;
                    color: #ffffff;
                    font-weight: bold;
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    text-align: left;
                }
                td {
                    padding: 10px;
                    border: 1px solid #cbd5e1;
                    vertical-align: top;
                    color: #334155;
                }
                .cat-row {
                    background-color: #f1f5f9;
                    font-weight: bold;
                    color: #1e3a8a;
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }
                .title-cell {
                    font-weight: 600;
                    color: #0f172a;
                    display: block;
                    margin-bottom: 4px;
                }
                .snippet-text {
                    font-size: 12px;
                    color: #64748b;
                    line-height: 1.4;
                    display: block;
                }
                a {
                    color: #2563eb;
                    text-decoration: underline;
                }
                @media print {
                    body { padding: 0; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <div>
                    <h1>${state.activeClient} Daily Media Monitor</h1>
                    <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Candour Communications PR Tracking</div>
                </div>
                <div class="date">${todayStr}</div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th style="text-align: center; width: 15%;">Article Date</th>
                        <th style="width: 50%;">Headline</th>
                        <th style="width: 20%;">Publication</th>
                        <th style="text-align: center; width: 15%;">Edition</th>
                    </tr>
                </thead>
                <tbody>
    `);
    
    const categories = state.activeClient === "RVNL" 
        ? ["Own News", "Key Projects", "Industry News"] 
        : ["Own News", "Accenture News", "Competitor News", "Industry News", "Partnering Institutions"];
    
    categories.forEach(cat => {
        if (grouped[cat] && grouped[cat].length > 0) {
            printWindow.document.write(`
                <tr class="cat-row">
                    <td colspan="4">${cat}</td>
                </tr>
            `);
            
            // Sort category items date newest first
            const catItems = grouped[cat];
            catItems.sort((a, b) => new Date(b.date) - new Date(a.date));
            
            catItems.forEach(art => {
                const displayDate = formatPrDate(art.date);
                const displayEdition = art.type === 'Online' ? 'Online Web' : 'Print';
                const publicationCell = art.link 
                    ? `<a href="${art.link}" target="_blank">${art.outlet}</a>`
                    : art.outlet;
                
                printWindow.document.write(`
                    <tr>
                        <td style="text-align: center;">${displayDate}</td>
                        <td>
                            <span class="title-cell">${art.title}</span>
                            ${art.snippet ? `<span class="snippet-text">${art.snippet}</span>` : ''}
                        </td>
                        <td>${publicationCell}</td>
                        <td style="text-align: center;">${displayEdition}</td>
                    </tr>
                `);
            });
        }
    });
    
    printWindow.document.write(`
                </tbody>
            </table>
            <script>
                window.onload = function() {
                    window.print();
                };
                window.onafterprint = function() {
                    window.close();
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Initialize the briefing tab
async function initBriefingTab() {
    const startDateInput = document.getElementById("briefing-start-date");
    const endDateInput = document.getElementById("briefing-end-date");
    
    const today = new Date();
    const twoDaysAgo = new Date();
    twoDaysAgo.setDate(today.getDate() - 2);

    const formatYYYYMMDD = (d) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const r = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${r}`;
    };

    if (startDateInput && !startDateInput.value) {
        startDateInput.value = formatYYYYMMDD(twoDaysAgo);
    }
    if (endDateInput && !endDateInput.value) {
        endDateInput.value = formatYYYYMMDD(today);
    }
    
    updateBriefingTimeRangeLabel();
}

// Update the selected range label and load cached briefing if available
async function updateBriefingTimeRangeLabel() {
    const startDateInput = document.getElementById("briefing-start-date");
    const endDateInput = document.getElementById("briefing-end-date");
    if (!startDateInput || !endDateInput) return;
    
    const startVal = startDateInput.value;
    const endVal = endDateInput.value;
    if (!startVal || !endVal) return;

    const rangeLabel = document.getElementById("briefing-time-range");
    if (rangeLabel) {
        const formatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
        const sStr = new Date(startVal).toLocaleDateString('en-US', formatOptions);
        const eStr = new Date(endVal).toLocaleDateString('en-US', formatOptions);
        rangeLabel.textContent = `${sStr} - ${eStr}`;
    }

    // Hide previous results and show checking status
    const resultsContainer = document.getElementById("briefing-results");
    if (resultsContainer) resultsContainer.classList.add("hidden");
    
    const statusContainer = document.getElementById("briefing-status-container");
    if (statusContainer) {
        statusContainer.style.display = "block";
        const statusText = document.getElementById("briefing-status-text");
        statusText.textContent = "Checking for saved range briefing in database...";
        statusText.style.color = "var(--text-secondary)";
        document.getElementById("briefing-spinner").style.display = "inline-block";
        document.getElementById("briefing-status-queries").innerHTML = "";
    }

    // Attempt to load from database
    const rangeId = `${startVal}_${endVal}`;
    const cachedBriefing = await loadBriefingFromFirestore(rangeId);
    const btnClear = document.getElementById("btn-clear-briefing");
    if (cachedBriefing) {
        currentBriefingData = cachedBriefing;
        renderBriefingResults(cachedBriefing);
        if (btnClear) btnClear.style.display = "inline-block";
        if (statusContainer) {
            document.getElementById("briefing-status-text").textContent = "✓ Saved briefing loaded from database.";
            document.getElementById("briefing-status-text").style.color = "var(--accent-green)";
            document.getElementById("briefing-spinner").style.display = "none";
        }
    } else {
        currentBriefingData = null;
        if (btnClear) btnClear.style.display = "none";
        if (statusContainer) {
            document.getElementById("briefing-status-text").textContent = "No briefing exists for this range. Click 'Run AI Briefing' to generate.";
            document.getElementById("briefing-status-text").style.color = "var(--text-muted)";
            document.getElementById("briefing-spinner").style.display = "none";
        }
    }
}

// Handler to clear a saved briefing from database and local cache
async function handleClearBriefing() {
    const startDateInput = document.getElementById("briefing-start-date");
    const endDateInput = document.getElementById("briefing-end-date");
    if (!startDateInput || !endDateInput) return;
    const startVal = startDateInput.value;
    const endVal = endDateInput.value;
    if (!startVal || !endVal) return;

    if (!confirm("Are you sure you want to delete the saved briefing for this range?")) {
        return;
    }

    const rangeId = `${startVal}_${endVal}`;
    try {
        const docId = `briefing_${rangeId}`;
        await db.collection('rvnl_briefings').doc(docId).delete();
        console.log("Briefing deleted from Firestore.");
    } catch (err) {
        console.warn("Firestore delete failed:", err);
    }

    localStorage.removeItem(`rvnl_briefing_${rangeId}`);

    currentBriefingData = null;
    const resultsContainer = document.getElementById("briefing-results");
    if (resultsContainer) resultsContainer.classList.add("hidden");

    const btnClear = document.getElementById("btn-clear-briefing");
    if (btnClear) btnClear.style.display = "none";

    const statusText = document.getElementById("briefing-status-text");
    if (statusText) {
        statusText.textContent = "Saved briefing deleted. Click 'Run AI Briefing' to generate a fresh one.";
        statusText.style.color = "var(--accent-amber)";
    }
    
    const queryLog = document.getElementById("briefing-status-queries");
    if (queryLog) {
        queryLog.innerHTML = "";
    }
}

// Main handler to run research and strategy generation
// Main handler to run research and strategy generation
// Main handler to run research and strategy generation
async function handleRunBriefing() {
    const startDateInput = document.getElementById("briefing-start-date");
    const endDateInput = document.getElementById("briefing-end-date");
    if (!startDateInput || !endDateInput) return;
    
    const startVal = startDateInput.value;
    const endVal = endDateInput.value;
    if (!startVal || !endVal) {
        alert("Please select both Start and End dates.");
        return;
    }

    const btnRunBriefing = document.getElementById("btn-run-briefing");
    const statusContainer = document.getElementById("briefing-status-container");
    const largeStatusText = document.getElementById("briefing-large-status-text");
    const subStatusText = document.getElementById("briefing-sub-status-text");
    const statusBadge = document.getElementById("briefing-status-badge");
    const resultsContainer = document.getElementById("briefing-results");
    const progressBar = document.getElementById("briefing-progress-bar");

    if (btnRunBriefing) {
        btnRunBriefing.disabled = true;
        btnRunBriefing.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Generating...';
    }

    if (statusContainer) statusContainer.style.display = "block";
    if (resultsContainer) resultsContainer.classList.add("hidden");
    if (progressBar) progressBar.style.width = "0%";
    if (statusBadge) {
        statusBadge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-blue); display: inline-block;"></span> INITIALIZING';
        statusBadge.style.color = "var(--accent-blue)";
        statusBadge.style.background = "rgba(59, 130, 246, 0.1)";
    }

    // Reset Pillar Cards style
    for (let i = 1; i <= 4; i++) {
        const pillar = document.getElementById(`pillar-${i}`);
        const desc = document.getElementById(`pillar-${i}-desc`);
        if (pillar) {
            pillar.style.opacity = "0.4";
            pillar.style.background = "rgba(255, 255, 255, 0.02)";
            pillar.style.borderColor = "rgba(255, 255, 255, 0.04)";
            pillar.style.boxShadow = "none";
        }
        if (desc) {
            desc.style.color = "var(--text-muted)";
            desc.textContent = i === 1 ? "Waiting for trigger" : i === 2 ? "Awaiting network" : "Idle";
        }
    }

    // Clear previous results view
    document.getElementById("briefing-exec-summary").textContent = "";
    document.getElementById("briefing-detailed-report").innerHTML = "";
    document.getElementById("briefing-sources").innerHTML = "";
    const stratList = document.getElementById("briefing-strategy-list");
    if (stratList) stratList.innerHTML = "";

    // 1. Gather news from Curated Database
    const startLimit = new Date(startVal);
    const endLimit = new Date(endVal);
    startLimit.setHours(0,0,0,0);
    endLimit.setHours(23,59,59,999);

    let gatheredItems = [];
    CURATED_NEWS.forEach(item => {
        const itemDate = new Date(item.date);
        if (itemDate >= startLimit && itemDate <= endLimit) {
            gatheredItems.push({ ...item, isCurated: true });
        }
    });

    // 2. Query Google News RSS for this range to see if there is any live content
    let liveCount = 0;
    try {
        const pad = (n) => String(n).padStart(2, '0');
        const afterStr = `${startLimit.getFullYear()}-${pad(startLimit.getMonth()+1)}-${pad(startLimit.getDate())}`;
        
        const endLimitPlusOne = new Date(endLimit);
        endLimitPlusOne.setDate(endLimitPlusOne.getDate() + 1);
        const beforeStr = `${endLimitPlusOne.getFullYear()}-${pad(endLimitPlusOne.getMonth()+1)}-${pad(endLimitPlusOne.getDate())}`;
        
        // Full RVNL company + industry keyword search
        const query = `"Rail Vikas Nigam" OR RVNL OR "Pradeep Gaur" OR "MP Singh" OR "Rishikesh-Karnaprayag" OR "New Pamban Bridge" OR "Vande Bharat" OR "UTF Harbour" OR "Navratna PSU" OR "Barddhaman" OR "TBM tunneling" after:${afterStr} before:${beforeStr}`;
        const feedUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-IN&gl=IN&ceid=IN:en&t=${Date.now()}`;
        
        let fetchedData = null;
        try {
            fetchedData = await fetchGoogleNewsRss(query);
        } catch (e) {
            console.warn("Date-bounded RSS fetch failed, will try broad fallback", e);
        }

        // Broad Search Fallback if date-bounded search returned nothing
        if (!fetchedData || fetchedData.length === 0) {
            const fallbackQuery = `"Rail Vikas Nigam" OR RVNL OR "Rishikesh-Karnaprayag" OR "New Pamban Bridge" OR "Vande Bharat" OR "railway electrification" OR "metro rail" OR "TBM tunnel" OR "rail bridge" OR "Indian Railways infrastructure"`;
            try {
                const results = await fetchGoogleNewsRss(fallbackQuery);
                fetchedData = results.filter(item => {
                    let parsedDate = new Date(item.pubDate);
                    return !isNaN(parsedDate.getTime()) && parsedDate >= startLimit && parsedDate <= endLimit;
                });
            } catch (fallbackErr) {
                console.warn("Broad RSS fallback fetch failed:", fallbackErr);
            }
        }

        if (fetchedData && fetchedData.length > 0) {
            fetchedData.forEach(item => {
                let pubDateStr = item.pubDate;
                let parsedDate = new Date(pubDateStr);
                if (isNaN(parsedDate.getTime())) parsedDate = new Date();
                
                const itemDateStr = `${parsedDate.getFullYear()}-${pad(parsedDate.getMonth()+1)}-${pad(parsedDate.getDate())}`;
                const tLower = item.title.toLowerCase();
                // Full RVNL company + industry keyword relevance filter
                const isRelevant = tLower.includes("rvnl") ||
                                   tLower.includes("rail vikas") ||
                                   tLower.includes("pradeep gaur") ||
                                   tLower.includes("mp singh") ||
                                   tLower.includes("rishikesh") ||
                                   tLower.includes("karnaprayag") ||
                                   tLower.includes("karnprayag") ||
                                   tLower.includes("new pamban") ||
                                   tLower.includes("vande bharat") ||
                                   tLower.includes("utf harbour") ||
                                   tLower.includes("navratna") ||
                                   tLower.includes("barddhaman") ||
                                   tLower.includes("tbm tunnel") ||
                                   tLower.includes("railway infrastructure") ||
                                   tLower.includes("metro rail") ||
                                   tLower.includes("indian railways") ||
                                   tLower.includes("tunnel boring") ||
                                   tLower.includes("railway electrification") ||
                                   tLower.includes("urban mass transit") ||
                                   tLower.includes("high-speed rail") ||
                                   tLower.includes("multimodal logistics") ||
                                   tLower.includes("hydro electrification") ||
                                   tLower.includes("rail signalling") ||
                                   tLower.includes("rail-cum-road") ||
                                   tLower.includes("rail bridge") ||
                                   tLower.includes("railway yard") ||
                                   tLower.includes("metro project") ||
                                   tLower.includes("3d printing railway") ||
                                   tLower.includes("carbon emission") && tLower.includes("rail");
                
                if (isRelevant) {
                    const exists = gatheredItems.some(c => c.title.toLowerCase().substring(0, 30) === item.title.toLowerCase().substring(0, 30));
                    if (!exists) {
                        const valMatch = item.title.match(/(?:rs\.?|₹)\s*(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:crore|cr|million|billion|lakh|crores)/i);
                        const pValue = valMatch ? `₹${valMatch[1]} Crore` : "Market Update";
                        
                        gatheredItems.push({
                            date: itemDateStr,
                            title: item.title,
                            url: item.link,
                            zone: "Indian Railways",
                            division: "Zonal Division",
                            value: pValue,
                            type: "Media Coverage Update",
                            subType: "PR & Media",
                            desc: "analyzing national press highlights and building social media conversations around this live update",
                            timeline: "Ongoing",
                            isCurated: false
                        });
                        liveCount++;
                    }
                }
            });
        }
    } catch (err) {
        console.warn("RSS date range fetch failed:", err);
    }

    gatheredItems.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (gatheredItems.length === 0) {
        if (btnRunBriefing) {
            btnRunBriefing.disabled = false;
            btnRunBriefing.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Run AI Briefing';
        }
        if (largeStatusText) {
            largeStatusText.textContent = "⚠ No news found.";
            subStatusText.textContent = "Please choose a different date range.";
        }
        return;
    }

    try {
        // Compile PR intelligence for each news item (LinkedIn/Twitter/Reel removed)
        const dayBriefings = gatheredItems.map(item => {
            const dateStr = item.date;
            const projectValue = item.value;
            const projectType = item.type;
            const subTypeTag = item.subType;
            const divisionName = item.division;

            const prTitle = `${subTypeTag} — ${divisionName}`;
            const prConcept = `Media intelligence on: "${item.title}".
Angle: National infrastructure impact, RVNL's role, project timeline (${item.timeline}), and policy significance.
Spokesperson: RVNL Corporate Communications / Pradeep Gaur, CMD.
Target Outlets: Financial Express, Business Standard, Construction World, ETInfra, The Hindu BusinessLine.`;
            const prCaption = `Media update: ${item.title}.

This milestone reinforces RVNL's position as India's leading railway infrastructure developer.

Read more: [Link to PR Room]

#RVNL #RailVikasNigam #IndianRailways #Infrastructure #${subTypeTag.replace(/\s+/g, '')} #NavratnaPSU`;

            return {
                date: item.date,
                title: item.title,
                url: item.url || "https://news.google.com",
                zone: item.zone,
                division: item.division,
                value: item.value,
                type: item.type,
                subType: item.subType,
                desc: item.desc,
                timeline: item.timeline,
                pr: { title: prTitle, concept: prConcept, caption: prCaption }
            };
        });

        // Compute aggregated Exec Summary
        const totalCount = dayBriefings.length;
        const projectWins = dayBriefings.filter(d => d.value.includes("Crore")).map(d => d.value);
        const winSummary = projectWins.length > 0 ? `securing major contracts worth a combined ${projectWins.join(" and ")}` : "hitting key infrastructural benchmarks";
        const dateRangeStr = document.getElementById("briefing-time-range").textContent;

        const execSummary = `During the period ${dateRangeStr}, RVNL demonstrated high-velocity capital execution and operational expansion across multiple zonal divisions. Key activities included ${winSummary}. These milestones reinforce RVNL's leadership in modernizing India's high-speed rail corridors and building robust infrastructural capacity.`;

        // Compute Detailed Report
        let detailedReport = `### Chronological Report of Milestones (${dateRangeStr})\n\n`;
        dayBriefings.forEach((b, idx) => {
            const fOptions = { day: 'numeric', month: 'short' };
            const dateStr = new Date(b.date).toLocaleDateString('en-US', fOptions);
            const tag = b.subType.replace(/\s+/g, '');
            
            detailedReport += `#### ${idx + 1}. [${dateStr}] ${b.title}\n`;
            detailedReport += `- **Division/Zone**: **${b.division}** (${b.zone})\n`;
            detailedReport += `- **Milestone Type**: ${b.type} (${b.value})\n`;
            detailedReport += `- **Operational Focus**: ${b.desc.charAt(0).toUpperCase() + b.desc.slice(1)}.\n`;
            detailedReport += `- **LinkedIn Strategy**: *${b.static.title}* &mdash; ${b.static.concept.replace(/\n/g, ' ')}\n`;
            detailedReport += `- **LinkedIn Post Draft**: "${b.static.caption.replace(/\n/g, ' ').substring(0, 280)}..."\n`;
            detailedReport += `- **X (Twitter) Tweet Draft**: "🚄 Milestone Win: ${b.title.substring(0, 160)}... Read the details here: [Link] #RVNL #IndianRailways #${tag}"\n`;
            detailedReport += `- **Video Reel Storyboard**: *${b.reel.title}* &mdash; ${b.reel.concept.replace(/\n/g, ' ')}\n\n`;
        });

        const briefingData = {
            rangeId: `${startVal}_${endVal}`,
            execSummary,
            detailedReport,
            sources: dayBriefings.map(d => ({ title: d.title, url: d.url })),
            days: dayBriefings
        };

        // Gather list of divisions for grounding log
        const divisionsList = Array.from(new Set(gatheredItems.map(item => item.division || item.zone)))
            .filter(d => d && d !== "Zonal Division" && d !== "Indian Railways")
            .slice(0, 3)
            .join(", ");
        const finalDivisions = divisionsList || "various rail zones";

        // Timeline variables
        const p1 = document.getElementById("pillar-1");
        const p1Desc = document.getElementById("pillar-1-desc");
        const p2 = document.getElementById("pillar-2");
        const p2Desc = document.getElementById("pillar-2-desc");
        const p3 = document.getElementById("pillar-3");
        const p3Desc = document.getElementById("pillar-3-desc");
        const p4 = document.getElementById("pillar-4");
        const p4Desc = document.getElementById("pillar-4-desc");

        // PROGRESSIVE dashboard step sequence
        const steps = [
            {
                time: 0,
                progress: "5%",
                large: "Spinning Up AI Strategy Core...",
                sub: "Allocating agent memory channels and context tokens...",
                fn: () => {
                    if (statusBadge) {
                        statusBadge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-blue); display: inline-block;"></span> SCANNING DATA';
                        statusBadge.style.color = "var(--accent-blue)";
                        statusBadge.style.background = "rgba(59, 130, 246, 0.1)";
                    }
                    if (p1) {
                        p1.style.opacity = "1";
                        p1.style.background = "rgba(59, 130, 246, 0.08)";
                        p1.style.borderColor = "rgba(59, 130, 246, 0.35)";
                        p1.style.boxShadow = "0 0 15px rgba(59, 130, 246, 0.2)";
                    }
                    if (p1Desc) {
                        p1Desc.style.color = "var(--accent-blue)";
                        p1Desc.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Ingesting...';
                    }
                }
            },
            {
                time: 1500,
                progress: "20%",
                large: "Analyzing Curated Milestones...",
                sub: `Scanning baseline repository database for range matching: ${startVal}`,
                fn: () => {
                    if (p1Desc) p1Desc.innerHTML = "🔍 Scanning DB...";
                }
            },
            {
                time: 3000,
                progress: "40%",
                large: "Crawling Google News RSS API...",
                sub: "Initiating search queries and parsing live press updates...",
                fn: () => {
                    if (p1) {
                        p1.style.background = "rgba(16, 185, 129, 0.08)";
                        p1.style.borderColor = "rgba(16, 185, 129, 0.35)";
                        p1.style.boxShadow = "none";
                    }
                    if (p1Desc) {
                        p1Desc.style.color = "var(--accent-green)";
                        p1Desc.textContent = `✓ Found ${gatheredItems.length} wins`;
                    }
                    if (p2) {
                        p2.style.opacity = "1";
                        p2.style.background = "rgba(139, 92, 246, 0.08)";
                        p2.style.borderColor = "rgba(139, 92, 246, 0.35)";
                        p2.style.boxShadow = "0 0 15px rgba(139, 92, 246, 0.2)";
                    }
                    if (p2Desc) {
                        p2Desc.style.color = "var(--accent-purple)";
                        p2Desc.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Scraping...';
                    }
                    if (statusBadge) {
                        statusBadge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-purple); display: inline-block;"></span> LIVE CRAWLING';
                        statusBadge.style.color = "var(--accent-purple)";
                        statusBadge.style.background = "rgba(139, 92, 246, 0.1)";
                    }
                }
            },
            {
                time: 4500,
                progress: "55%",
                large: "Deduplicating Vector Linkages...",
                sub: `Comparing web mentions with local documents for: ${finalDivisions}`,
                fn: () => {
                    if (p2Desc) p2Desc.textContent = "🔄 Filtering duplicate feeds...";
                }
            },
            {
                time: 6000,
                progress: "70%",
                large: "Synthesizing B2B Zonal Strategies...",
                sub: "Running financial metrics extraction and corporate alignment model...",
                fn: () => {
                    if (p2) {
                        p2.style.background = "rgba(16, 185, 129, 0.08)";
                        p2.style.borderColor = "rgba(16, 185, 129, 0.35)";
                        p2.style.boxShadow = "none";
                    }
                    if (p2Desc) {
                        p2Desc.style.color = "var(--accent-green)";
                        p2Desc.textContent = `✓ Merged ${liveCount} items`;
                    }
                    if (p3) {
                        p3.style.opacity = "1";
                        p3.style.background = "rgba(245, 158, 11, 0.08)";
                        p3.style.borderColor = "rgba(245, 158, 11, 0.35)";
                        p3.style.boxShadow = "0 0 15px rgba(245, 158, 11, 0.2)";
                    }
                    if (p3Desc) {
                        p3Desc.style.color = "var(--accent-amber)";
                        p3Desc.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Synthesizing...';
                    }
                    if (statusBadge) {
                        statusBadge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-amber); display: inline-block;"></span> MODEL THINKING';
                        statusBadge.style.color = "var(--accent-amber)";
                        statusBadge.style.background = "rgba(245, 158, 11, 0.1)";
                    }
                }
            },
            {
                time: 7500,
                progress: "82%",
                large: "Drafting Executive Reports & Narrative Tones...",
                sub: "Formatting chronological tables and calculating PR indices...",
                fn: () => {
                    if (p3Desc) p3Desc.textContent = "📝 Writing summaries...";
                }
            },
            {
                time: 9000,
                progress: "93%",
                large: "Generating Creative Asset Deliverables...",
                sub: "Planning Static creatives, 15-second transition reels, and official copy...",
                fn: () => {
                    if (p3) {
                        p3.style.background = "rgba(16, 185, 129, 0.08)";
                        p3.style.borderColor = "rgba(16, 185, 129, 0.35)";
                        p3.style.boxShadow = "none";
                    }
                    if (p3Desc) {
                        p3Desc.style.color = "var(--accent-green)";
                        p3Desc.textContent = "✓ Context compiled";
                    }
                    if (p4) {
                        p4.style.opacity = "1";
                        p4.style.background = "rgba(16, 185, 129, 0.08)";
                        p4.style.borderColor = "rgba(16, 185, 129, 0.35)";
                        p4.style.boxShadow = "0 0 15px rgba(16, 185, 129, 0.2)";
                    }
                    if (p4Desc) {
                        p4Desc.style.color = "var(--accent-green)";
                        p4Desc.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Drafting assets...';
                    }
                    if (statusBadge) {
                        statusBadge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-green); display: inline-block;"></span> DRAFTING ASSETS';
                        statusBadge.style.color = "var(--accent-green)";
                        statusBadge.style.background = "rgba(16, 185, 129, 0.1)";
                    }
                }
            },
            {
                time: 10000,
                progress: "100%",
                large: "✓ Strategy Briefing Generation Complete!",
                sub: "Strategy dossier compiled and saved to database.",
                fn: () => {
                    if (p4) {
                        p4.style.background = "rgba(16, 185, 129, 0.08)";
                        p4.style.borderColor = "rgba(16, 185, 129, 0.35)";
                        p4.style.boxShadow = "none";
                    }
                    if (p4Desc) {
                        p4Desc.style.color = "var(--accent-green)";
                        p4Desc.textContent = "✓ 3 concepts drafted";
                    }
                    if (statusBadge) {
                        statusBadge.innerHTML = '<span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-green); display: inline-block;"></span> COMPLETED';
                        statusBadge.style.color = "var(--accent-green)";
                        statusBadge.style.background = "rgba(16, 185, 129, 0.1)";
                    }
                }
            }
        ];

        steps.forEach(step => {
            setTimeout(async () => {
                if (largeStatusText) largeStatusText.textContent = step.large;
                if (subStatusText) subStatusText.textContent = step.sub;
                if (progressBar) progressBar.style.width = step.progress;
                if (step.fn) step.fn();

                // If final step, render results and enable button
                if (step.time === 10000) {
                    currentBriefingData = briefingData;
                    await saveBriefingToFirestore(briefingData.rangeId, briefingData);

                    // Render to UI
                    renderBriefingResults(briefingData);

                    if (btnRunBriefing) {
                        btnRunBriefing.disabled = false;
                        btnRunBriefing.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Run AI Briefing';
                    }
                    const btnClear = document.getElementById("btn-clear-briefing");
                    if (btnClear) btnClear.style.display = "inline-block";
                }
            }, step.time);
        });

    } catch (err) {
        console.error("Briefing execution error: ", err);
        if (largeStatusText) {
            largeStatusText.textContent = "✗ Generation Failed";
            subStatusText.textContent = err.message;
        }
        if (btnRunBriefing) {
            btnRunBriefing.disabled = false;
            btnRunBriefing.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Run AI Briefing';
        }
    }
}

// Render the briefing results object to the UI elements
function renderBriefingResults(data) {
    document.getElementById("briefing-exec-summary").textContent = data.execSummary.trim();

    // Render Detailed Intelligence Report as a timeline of card elements
    const reportContainer = document.getElementById("briefing-detailed-report");
    reportContainer.innerHTML = "";
    
    if (data.days && data.days.length > 0) {
        const sortedDays = [...data.days].reverse();
        sortedDays.forEach((day, idx) => {
            const fOptions = { day: 'numeric', month: 'short' };
            const dateStr = new Date(day.date).toLocaleDateString('en-US', fOptions);
            const tag = day.subType.replace(/\s+/g, '');
            
            const card = document.createElement("div");
            card.className = "milestone-card";
            card.style.background = "var(--bg-secondary)";
            card.style.border = "1px solid var(--border-color)";
            card.style.borderRadius = "18px";
            card.style.padding = "24px";
            card.style.marginBottom = "24px";
                card.innerHTML = `
                <!-- Top Meta Row -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; flex-wrap: wrap; gap: 8px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--accent-purple); background: rgba(139, 92, 246, 0.1); padding: 5px 12px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px;">
                        ${dateStr}
                    </span>
                    <span style="font-size: 13.5px; color: var(--text-muted); font-weight: 600;">
                        <i class="fa-solid fa-train-subway" style="margin-right: 4px; color: var(--accent-blue);"></i> ${day.division} &bull; ${day.zone}
                    </span>
                </div>

                <!-- Title -->
                <h4 style="font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 16px; line-height: 1.4;">
                    ${day.url ? `<a href="${day.url}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: none;">${day.title} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 12px; color: var(--accent-blue); margin-left: 4px;"></i></a>` : day.title}
                </h4>

                <!-- Scope & Focus -->
                <div style="display: flex; gap: 14px; font-size: 13px; margin-bottom: 20px; flex-wrap: wrap; width: 100%;">
                    <div style="background: var(--bg-primary); padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); flex: 1; min-width: 200px;">
                        <strong style="color: var(--text-primary);">Milestone Scope:</strong> <span style="color: var(--text-secondary);">${day.type} (${day.value})</span>
                    </div>
                    <div style="background: var(--bg-primary); padding: 10px 14px; border-radius: 8px; border: 1px solid var(--border-color); flex: 1.5; min-width: 250px;">
                        <strong style="color: var(--text-primary);">Operational Focus:</strong> <span style="color: var(--text-secondary);">${day.desc}</span>
                    </div>
                </div>

                <!-- Divider -->
                <div style="border-top: 1px solid var(--border-color); margin-bottom: 20px;"></div>

                <!-- PR Update Panel (direct, no tabs) -->
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom: 12px;">
                    <span style="font-size: 12px; font-weight: 700; color: var(--accent-purple); text-transform: uppercase;">PR Update / Media Angle</span>
                    <span style="font-size: 12px; color: var(--text-muted); font-style: italic;">PR Title: ${day.pr.title}</span>
                </div>
                <div style="font-size: 14px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 14px;">
                    <strong style="color: var(--text-primary);">Release Angle &amp; Target Outlets:</strong> ${day.pr.concept}
                </div>
                <div class="draft-container">
                    <div style="white-space: pre-wrap; font-style: italic; line-height: 1.5; max-height: 150px; overflow-y: auto;">${day.pr.caption}</div>
                    <button class="copy-btn-briefing" onclick="copyBriefingText(this)" title="Copy PR Draft">
                        <i class="fa-solid fa-copy"></i>
                    </button>
                </div>
                <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                    <button class="btn btn-secondary" onclick="addDynamicBriefingStrategyToTracker(${idx}, 'pr')" style="padding: 8px 16px; font-size: 12px;">
                        <i class="fa-solid fa-plus"></i> Add PR to Tracker
                    </button>
                </div>
            `;
            reportContainer.appendChild(card);
        });
    } else {
        reportContainer.innerHTML = `<p class="text-muted" style="font-size: 13.5px; text-align: center; margin-top: 20px;">No milestones detailed.</p>`;
    }

    // Sources Render
    const sourcesContainer = document.getElementById("briefing-sources");
    sourcesContainer.innerHTML = "";
    if (data.sources && data.sources.length > 0) {
        // De-duplicate sources
        const seenUrls = new Set();
        data.sources.forEach(src => {
            if (seenUrls.has(src.url)) return;
            seenUrls.add(src.url);

            const anchor = document.createElement("a");
            anchor.className = "briefing-source-link";
            anchor.href = src.url;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            
            let domain = "Link";
            try {
                domain = new URL(src.url).hostname.replace('www.', '');
            } catch(e) {}

            anchor.innerHTML = `
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
                <div style="flex-grow: 1; min-width: 0;">
                    <strong style="display: block; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text-primary);">${src.title}</strong>
                    <span style="font-size: 11px; color: var(--text-muted); word-break: break-all; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: block;">${src.url}</span>
                </div>
                <span class="briefing-source-domain">${domain}</span>
            `;
            sourcesContainer.appendChild(anchor);
        });
    } else {
        sourcesContainer.innerHTML = `<p class="text-muted" style="font-size: 13px;">No explicit sources cited. The report represents general web findings.</p>`;
    }

    // Show Results
    document.getElementById("briefing-results").classList.remove("hidden");
}

// Global helper to switch briefing card tabs dynamically
window.switchBriefingCardTab = function(event, cardIdx, tabName) {
    if (event) event.preventDefault();

    const button = event.currentTarget;
    const navContainer = button.parentElement;
    
    // Deactivate all buttons in this navigation bar
    const buttons = navContainer.querySelectorAll('.briefing-tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Activate current tab button
    button.classList.add('active');
    
    // Hide all panels inside this card's panel container
    const card = navContainer.parentElement;
    const panelsContainer = card.querySelector('.briefing-panels-container');
    const panels = panelsContainer.querySelectorAll('.briefing-panel');
    panels.forEach(panel => panel.classList.add('hidden-panel'));
    
    // Show selected panel
    const activePanel = panelsContainer.querySelector(`#panel-${cardIdx}-${tabName}`);
    if (activePanel) {
        activePanel.classList.remove('hidden-panel');
    }
};

// Global helper to copy briefing captions to clipboard and provide micro-interactions
window.copyBriefingText = function(btn) {
    const textContainer = btn.previousElementSibling;
    if (!textContainer) return;
    
    const text = textContainer.textContent || textContainer.innerText;
    navigator.clipboard.writeText(text).then(() => {
        // Show check icon as immediate visual feedback
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-circle-check" style="color: var(--accent-green);"></i>';
        btn.style.pointerEvents = 'none';
        
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.pointerEvents = 'auto';
        }, 1500);
    }).catch(err => {
        console.error("Clipboard copy failed: ", err);
    });
};

// Convert Strategy Card info to Task Drawer Prefills
window.addDynamicBriefingStrategyToTracker = function(dayIndex, strategyType) {
    if (!currentBriefingData || !currentBriefingData.days || !currentBriefingData.days[dayIndex]) {
        alert("No strategy data found.");
        return;
    }
    const dayData = currentBriefingData.days[dayIndex];
    const dates = getBriefingDates(dayData.date);

    let prefill = {
        status: "WIP",
        owner: "Sanjam",
        month: dates.targetMonthStr, // e.g. "June 2026"
        week: dates.targetWeekStr,    // e.g. "Week 2"
        date: dates.specificDateStr   // e.g. "10th June"
    };

    if (strategyType === "static") {
        prefill.type = "Social Media";
        prefill.subType = "All Platforms";
        prefill.title = `[Briefing] ${dayData.static.title}`;
        prefill.remarks = `Concept: ${dayData.static.concept}\n\nCaption:\n${dayData.static.caption}`;
    } else if (strategyType === "twitter") {
        prefill.type = "Social Media";
        prefill.subType = "X (Twitter)";
        const shortTitle = dayData.title.length > 40 ? dayData.title.substring(0, 40) + "..." : dayData.title;
        prefill.title = `[Briefing] Tweet: ${shortTitle}`;
        const tag = dayData.subType.replace(/\s+/g, '');
        prefill.remarks = `🚄 Milestone Win: ${dayData.title.substring(0, 150)}...\n\nRead the details here: [Link] #RVNL #IndianRailways #${tag}`;
    } else if (strategyType === "reel") {
        prefill.type = "Creative / Collateral";
        prefill.subType = "Video";
        prefill.title = `[Briefing] ${dayData.reel.title}`;
        prefill.remarks = `Video Concept: ${dayData.reel.concept}\n\nAudio/Vibe Details:\n${dayData.reel.caption}`;
    } else if (strategyType === "pr") {
        prefill.type = "PR Update";
        prefill.subType = "Press Release";
        prefill.title = `[Briefing] ${dayData.pr.title}`;
        prefill.remarks = `PR Concept: ${dayData.pr.concept}\n\nHook/Copy:\n${dayData.pr.caption}`;
    }

    // Switch tab to tracker and open form drawer with prefill data
    switchTab("tracker");
    openDrawer(null, prefill);
};

// helper to format dates
function getBriefingDates(selectedDateStr) {
    const selectedDate = selectedDateStr ? new Date(selectedDateStr) : new Date();
    const yesterdayDate = new Date(selectedDate);
    yesterdayDate.setDate(selectedDate.getDate() - 1);
    const formatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    
    return {
        todayStr: selectedDate.toLocaleDateString('en-US', formatOptions),
        yesterdayStr: yesterdayDate.toLocaleDateString('en-US', formatOptions),
        targetMonthStr: selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        targetWeekStr: getWeekFromDate(selectedDate),
        specificDateStr: formatOrdinalDate(selectedDate)
    };
}

function getWeekFromDate(date) {
    const day = date.getDate();
    if (day <= 7) return "Week 1";
    if (day <= 14) return "Week 2";
    if (day <= 21) return "Week 3";
    if (day <= 28) return "Week 4";
    return "Week 5";
}

function standardizeDateString(dateStr) {
    if (!dateStr || dateStr === 'Published' || dateStr.toLowerCase().startsWith('week')) return dateStr;
    
    const cleanStr = dateStr.trim();
    const d = new Date(cleanStr);
    if (!isNaN(d.getTime()) && !/^\d+$/.test(cleanStr)) {
        const day = d.getDate();
        const month = d.toLocaleDateString('en-US', { month: 'long' });
        let suffix = "th";
        if (day === 1 || day === 21 || day === 31) suffix = "st";
        else if (day === 2 || day === 22) suffix = "nd";
        else if (day === 3 || day === 23) suffix = "rd";
        return `${day}${suffix} ${month}`;
    }
    
    const match = cleanStr.match(/(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)/i);
    if (match) {
        const day = parseInt(match[1]);
        let monthStr = match[2];
        const monthNames = {
            jan: "January", feb: "February", mar: "March", apr: "April", may: "May", jun: "June",
            jul: "July", aug: "August", sep: "September", oct: "October", nov: "November", dec: "December",
            january: "January", february: "February", march: "March", april: "April", june: "June",
            july: "July", august: "August", september: "September", october: "October", november: "November", december: "December"
        };
        const key = monthStr.toLowerCase().substring(0, 3);
        const fullMonth = monthNames[key] || monthStr;
        
        let suffix = "th";
        if (day === 1 || day === 21 || day === 31) suffix = "st";
        else if (day === 2 || day === 22) suffix = "nd";
        else if (day === 3 || day === 23) suffix = "rd";
        return `${day}${suffix} ${fullMonth}`;
    }
    
    return dateStr;
}

function formatOrdinalDate(date) {
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    let suffix = "th";
    if (day === 1 || day === 21 || day === 31) suffix = "st";
    else if (day === 2 || day === 22) suffix = "nd";
    else if (day === 3 || day === 23) suffix = "rd";
    return `${day}${suffix} ${month}`;
}

// Fallback standard logic loop to support multiple configurations without search grounding
async function callStandardGemini(apiKey, prompt) {
    const configs = [
        { version: "v1beta", model: "gemini-2.0-flash" },
        { version: "v1beta", model: "gemini-2.0-flash-lite" },
        { version: "v1beta", model: "gemini-2.5-flash" },
        { version: "v1beta", model: "gemini-pro-latest" }
    ];
    
    let errors = [];
    for (const config of configs) {
        try {
            const url = `https://generativelanguage.googleapis.com/${config.version}/models/${config.model}:generateContent?key=${apiKey}`;
            const makeRequest = async () => {
                return await fetch(url, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                });
            };

            let response;
            let retries = 3;
            for (let r = 0; r < retries; r++) {
                response = await makeRequest();
                if (response.status === 429 || response.status === 503) {
                    if (r < retries - 1) {
                        const waitTime = (r + 1) * 2000;
                        console.warn(`Got status ${response.status} for ${config.model} (${config.version}). Retrying in ${waitTime/1000}s (Attempt ${r+1}/${retries})...`);
                        await new Promise(resolve => setTimeout(resolve, waitTime));
                    }
                } else {
                    break;
                }
            }

            if (response.ok) {
                const data = await response.json();
                if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errText = await response.text();
                console.warn(`Gemini call failed for ${config.model} (${config.version}):`, errText);
                errors.push(`${config.model} (${config.version}): Status ${response.status} - ${errText}`);
            }
        } catch (err) {
            console.warn(`Gemini fetch error for ${config.model} (${config.version}):`, err);
            errors.push(`${config.model} (${config.version}): ${err.message}`);
        }
    }

    // Try programmatically loading all models from Google AI Studio to see which ones are registered
    let availableModelsText = "";
    try {
        const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const listRes = await fetch(listUrl);
        if (listRes.ok) {
            const listData = await listRes.json();
            const names = listData.models ? listData.models.map(m => m.name.replace('models/', '')) : [];
            availableModelsText = `\n\nAvailable models for your API key: ${names.join(', ')}`;
        }
    } catch (listErr) {
        console.warn("Failed to fetch available models list:", listErr);
    }
    
    throw new Error("All Gemini configurations failed:\n" + errors.map(e => `• ${e}`).join('\n') + availableModelsText);
}

// Local storage and firestore loading caching functions
async function saveBriefingToFirestore(dateStr, briefingData) {
    const docId = `briefing_${dateStr}`;
    const docRef = db.collection('rvnl_briefings').doc(docId);
    try {
        await docRef.set({
            date: dateStr,
            briefing: briefingData,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log("Briefing successfully saved to Firestore.");
    } catch (err) {
        console.error("Error saving briefing to Firestore: ", err);
        // Fallback to localStorage
        localStorage.setItem(`rvnl_briefing_${dateStr}`, JSON.stringify(briefingData));
    }
}

async function loadBriefingFromFirestore(dateStr) {
    const docId = `briefing_${dateStr}`;
    const docRef = db.collection('rvnl_briefings').doc(docId);
    try {
        const doc = await docRef.get();
        if (doc.exists) {
            return doc.data().briefing;
        }
    } catch (err) {
        console.error("Error loading briefing from Firestore: ", err);
        // Fallback to localStorage
        const local = localStorage.getItem(`rvnl_briefing_${dateStr}`);
        if (local) {
            try { return JSON.parse(local); } catch(e) {}
        }
    }
    return null;
}

// Convert markdown structures into simple HTML structures
function convertMarkdownToHtml(md) {
    if (!md) return "";
    let html = md
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        // Headings
        .replace(/^### (.*$)/gim, '<h4>$1</h4>')
        .replace(/^## (.*$)/gim, '<h3>$1</h3>')
        .replace(/^# (.*$)/gim, '<h2>$1</h2>')
        // Bold
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        // Bullet points
        .replace(/^\s*[-*+]\s+(.*$)/gim, '<li>$1</li>')
        // Simple paragraph wrapper
        .replace(/\n\n/g, '<br><br>');
    
    // Quick cleanup of lists
    html = html.replace(/(<li>.*<\/li>)/gim, '<ul>$1<\/ul>');
    // Merge adjacent <ul> tags
    html = html.replace(/<\/ul>\s*<ul>/g, '');
    
    return html;
}

// Extract field items using regex matching
function extractField(text, regex) {
    const match = text.match(regex);
    return match ? match[1].trim() : "";
}

// Parse markdown sections out to individual elements with high formatting tolerance
function parseBriefingMarkdown(markdown) {
    const sections = {
        execSummary: "",
        detailedReport: "",
        staticTitle: "Celebrate Recent Milestone",
        staticConcept: "No concept generated.",
        staticCaption: "No caption generated.",
        reelTitle: "Day in the Life of Rail Infrastructure",
        reelConcept: "No concept generated.",
        reelCaption: "No caption generated.",
        prTitle: "National Press Release update",
        prConcept: "No concept generated.",
        prCaption: "No caption generated."
    };

    if (!markdown) return sections;

    // Normalize markdown bullets and labels to make regex parsing 100% reliable
    let normalized = markdown
        // Replace carriage returns
        .replace(/\r\n/g, '\n')
        // Normalize bullet points to simple hyphens
        .replace(/^\s*[\*\+]\s+/gm, '- ')
        // Normalize bold label formats
        .replace(/^\s*[-*+]?\s*\*\*(Title|Concept|Suggested\s+Caption|Caption|Platform)\*\*:\s*/gim, '- **$1**: ')
        .replace(/^\s*[-*+]?\s*\*\*(Title|Concept|Suggested\s+Caption|Caption|Platform):\*\*\s*/gim, '- **$1**: ')
        .replace(/^\s*[-*+]?\s*(Title|Concept|Suggested\s+Caption|Caption|Platform):\s*/gim, '- **$1**: ');

    // Extract Executive Summary
    const execMatch = normalized.match(/(?:#+\s*EXECUTIVE\s*SUMMARY|Executive\s*Summary:?)\s*\n+([\s\S]*?)(?=\n#+ |\n\*\*|\n[A-Z\s]+:|$)/i);
    if (execMatch) {
        sections.execSummary = execMatch[1].trim();
    }

    // Extract Detailed Report
    const reportMatch = normalized.match(/(?:#+\s*INTERNET\s*RESEARCH\s*REPORT|Internet\s*Research\s*Report:?)\s*\n+([\s\S]*?)(?=\n#+\s*(?:STRATEGY|ACTION)|$)/i);
    if (reportMatch) {
        sections.detailedReport = reportMatch[1].trim();
    } else {
        // Fallback: search for anything before STRATEGY section
        const strategyIndex = normalized.search(/#+\s*(?:STRATEGY|ACTION)/i);
        if (strategyIndex !== -1) {
            const beforeStrategy = normalized.substring(0, strategyIndex);
            sections.detailedReport = beforeStrategy.replace(/#+\s*EXECUTIVE\s*SUMMARY[\s\S]*?(?=#+|$)/i, '').trim();
        }
    }

    // Locate the strategy text segment
    const strategyMatch = normalized.match(/(?:#+\s*(?:STRATEGY|ACTION\s*PLAN|STRATEGY\s*&\s*ACTION\s*PLAN))([\s\S]*)$/i);
    const strategyText = strategyMatch ? strategyMatch[1] : normalized;

    // Split strategy text into sections by subheadings (## Static Creative, ## Reel Concept, etc.)
    const subParts = strategyText.split(/(?=\n#+\s+|\n\*\*)/);

    subParts.forEach(part => {
        const partTrimmed = part.trim();
        const partLower = partTrimmed.toLowerCase();

        // Helper to extract fields from a specific strategy block
        const parseBlockFields = (blockText) => {
            const titleMatch = blockText.match(/-\s*\*\*Title\*\*:\s*(.*)/i);
            const conceptMatch = blockText.match(/-\s*\*\*Concept\*\*:\s*([\s\S]*?)(?=\n- |\n#+ |\n\*\*|$)/i);
            const captionMatch = blockText.match(/-\s*\*\*(?:Suggested\s+Caption|Caption)\*\*:\s*([\s\S]*?)(?=\n- |\n#+ |\n\*\*|$)/i);

            return {
                title: titleMatch ? titleMatch[1].trim() : "",
                concept: conceptMatch ? conceptMatch[1].trim() : "",
                caption: captionMatch ? captionMatch[1].trim() : ""
            };
        };

        if (partLower.includes('static') || partLower.includes('graphic') || partLower.includes('image')) {
            const fields = parseBlockFields(partTrimmed);
            if (fields.title) sections.staticTitle = fields.title;
            if (fields.concept) sections.staticConcept = fields.concept;
            if (fields.caption) sections.staticCaption = fields.caption;
        } else if (partLower.includes('reel') || partLower.includes('video') || partLower.includes('short')) {
            const fields = parseBlockFields(partTrimmed);
            if (fields.title) sections.reelTitle = fields.title;
            if (fields.concept) sections.reelConcept = fields.concept;
            if (fields.caption) sections.reelCaption = fields.caption;
        } else if (partLower.includes('pr') || partLower.includes('article') || partLower.includes('press') || partLower.includes('release')) {
            const fields = parseBlockFields(partTrimmed);
            if (fields.title) sections.prTitle = fields.title;
            if (fields.concept) sections.prConcept = fields.concept;
            if (fields.caption) sections.prCaption = fields.caption;
        }
    });

    // Final cleanups & fallbacks
    if (!sections.execSummary) {
        sections.execSummary = markdown.split('\n').filter(line => line.trim() && !line.startsWith('#')).slice(0, 2).join('\n') || "Briefing summary generated.";
    }
    if (!sections.detailedReport) {
        sections.detailedReport = markdown;
    }

    // Secondary fallback using raw block contents if concept fields are still default
    subParts.forEach(part => {
        const partTrimmed = part.trim();
        const partLower = partTrimmed.toLowerCase();
        if (partLower.includes('static') || partLower.includes('graphic') || partLower.includes('image')) {
            if (sections.staticConcept === "No concept generated.") {
                sections.staticConcept = partTrimmed.replace(/#+.*?\n/g, '').replace(/-\s*\*\*Title\*\*:\s*.*?\n/g, '').trim();
            }
        } else if (partLower.includes('reel') || partLower.includes('video') || partLower.includes('short')) {
            if (sections.reelConcept === "No concept generated.") {
                sections.reelConcept = partTrimmed.replace(/#+.*?\n/g, '').replace(/-\s*\*\*Title\*\*:\s*.*?\n/g, '').trim();
            }
        } else if (partLower.includes('pr') || partLower.includes('article') || partLower.includes('press') || partLower.includes('release')) {
            if (sections.prConcept === "No concept generated.") {
                sections.prConcept = partTrimmed.replace(/#+.*?\n/g, '').replace(/-\s*\*\*Title\*\*:\s*.*?\n/g, '').trim();
            }
        }
    });

    return sections;
}


// ====================================================
// REAL-TIME FIRESTORE DEV-BETA CHAT ENGINE
// ====================================================
let chatUnsubscribe = null;
let currentChatTarget = 'group_all'; // 'group_all', 'group_CLIENT', or user email string for DM

function initDeveloperChat() {
    // Bootstrap chat messages cache from localStorage
    try {
        state.chatMessagesCache = JSON.parse(localStorage.getItem("rvnl_chat_messages_cache")) || {};
    } catch(e) {
        state.chatMessagesCache = {};
    }

    // 1. Create Floating Toggle Trigger & Chat Container markup dynamically
    injectChatMarkup();

    // 2. Wire up UI Open/Close Toggle listeners
    const toggleBtn = document.getElementById("dev-chat-toggle-btn");
    const closeBtn = document.getElementById("dev-chat-close-btn");
    const drawer = document.getElementById("dev-chat-drawer");

    if (toggleBtn && drawer) {
        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            drawer.classList.toggle("active");
            if (drawer.classList.contains("active")) {
                loadChatMessages();
                // Clear unread badge
                const unreadBadge = toggleBtn.querySelector(".chat-unread-badge");
                if (unreadBadge) unreadBadge.style.display = "none";
            }
        });
    }

    if (closeBtn && drawer) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            drawer.classList.remove("active");
        });
    }

    // Wire up sidebar Lab Features link to open chat as well
    const teamChatSidebarBtn = document.querySelector(".dev-feature-btn");
    if (teamChatSidebarBtn) {
        // Override original alert behavior to open the drawer
        teamChatSidebarBtn.setAttribute("onclick", "");
        teamChatSidebarBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (drawer) {
                drawer.classList.add("active");
                loadChatMessages();
            }
        });
    }

    // Close chat drawer when clicking outside it
    window.addEventListener("click", (e) => {
        if (drawer && drawer.classList.contains("active")) {
            // Check if click target is outside the drawer AND outside toggle buttons
            const isClickInsideDrawer = drawer.contains(e.target);
            const isClickOnToggle = toggleBtn && toggleBtn.contains(e.target);
            const isClickOnSidebarBtn = teamChatSidebarBtn && teamChatSidebarBtn.contains(e.target);
            
            if (!isClickInsideDrawer && !isClickOnToggle && !isClickOnSidebarBtn) {
                drawer.classList.remove("active");
            }
        }
    });

    // 3. Wire up Chat Target switching click handlers (Channels vs DMs)
    setupChatChannelSwitchers();

    // 4. Wire up Message Send form submission & input events directly
    const sendForm = document.getElementById("dev-chat-send-form");
    const sendInput = document.getElementById("dev-chat-input");
    
    async function triggerMessageSend() {
        if (!sendInput) return;
        const text = sendInput.value.trim();
        if (!text) return;

        console.log("Form/button triggered message send: ", text);
        sendInput.value = "";
        await sendChatMessage(text);
    }

    if (sendForm && sendInput) {
        sendForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            e.stopPropagation();
            await triggerMessageSend();
        });

        // Add Enter key event listener directly to input as backup
        sendInput.addEventListener("keydown", async (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                e.stopPropagation();
                await triggerMessageSend();
            }
        });
    }

    // Direct click handler on the send button as secondary backup
    const sendButton = sendForm ? sendForm.querySelector("button[type='submit']") : null;
    if (sendButton) {
        sendButton.addEventListener("click", async (e) => {
            e.preventDefault();
            e.stopPropagation();
            await triggerMessageSend();
        });
    }

    // 5. Setup listener to monitor for incoming message count badges
    monitorUnreadMessageBadge();

    // 6. Setup custom groups creation and synchronization
    setupCustomGroupModal();
    monitorCustomGroups();
}

function injectChatMarkup() {
    if (document.getElementById("dev-chat-drawer")) return; // Already injected

    // Create Toggle Button
    const toggle = document.createElement("button");
    toggle.id = "dev-chat-toggle-btn";
    toggle.className = "no-print";
    toggle.style.cssText = "position: fixed; bottom: 25px; right: 25px; width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #7c3aed, #3b82f6); color: #fff; border: none; cursor: pointer; box-shadow: 0 8px 24px rgba(124, 58, 237, 0.35); display: flex; align-items: center; justify-content: center; font-size: 22px; z-index: 999; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);";
    toggle.innerHTML = `<i class="fa-solid fa-comments"></i><span class="chat-unread-badge" style="display: none; position: absolute; top: -5px; right: -5px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: #10b981; border: 2px solid #fff; color: #fff; font-size: 9.5px; font-weight: 700; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4); box-sizing: border-box; line-height: 1;"></span>`;
    
    // Add hover zoom effect
    toggle.addEventListener("mouseenter", () => {
        toggle.style.transform = "scale(1.08) translateY(-2px)";
        toggle.style.boxShadow = "0 12px 30px rgba(124, 58, 237, 0.45)";
    });
    toggle.addEventListener("mouseleave", () => {
        toggle.style.transform = "scale(1) translateY(0)";
        toggle.style.boxShadow = "0 8px 24px rgba(124, 58, 237, 0.35)";
    });

    // Create Chat Slide-out Panel
    const drawer = document.createElement("div");
    drawer.id = "dev-chat-drawer";
    drawer.className = "no-print";
    drawer.style.cssText = "position: fixed; top: 0; right: -600px; width: 600px; height: 100%; background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-left: 1px solid rgba(139, 92, 246, 0.15); box-shadow: -10px 0 40px rgba(0,0,0,0.15); z-index: 1000; display: flex; flex-direction: column; transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1); box-sizing: border-box; overflow: hidden; font-family: 'Inter', sans-serif;";
    
    // Style tags for theme compatibility & animations
    const style = document.createElement("style");
    style.id = "dev-chat-custom-styles";
    style.innerHTML = `
        #dev-chat-drawer.active { right: 0 !important; }
        body.dark-theme #dev-chat-drawer {
            background: rgba(15, 23, 42, 0.95) !important;
            border-left-color: rgba(167, 139, 250, 0.12) !important;
        }
        .chat-channel-item {
            padding: 10px 12px;
            border-radius: 8px;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 13px;
            color: var(--text-secondary);
            font-weight: 500;
            transition: all 0.15s ease;
        }
        .chat-channel-item:hover {
            background: rgba(139, 92, 246, 0.05);
            color: var(--text-primary);
        }
        .chat-channel-item.active {
            background: rgba(139, 92, 246, 0.08);
            color: #7c3aed;
            font-weight: 600;
        }
        body.dark-theme .chat-channel-item.active {
            color: #c084fc;
            background: rgba(167, 139, 250, 0.12);
        }
        .chat-messages-container {
            background-color: #f8fafc;
            background-image: linear-gradient(135deg, rgba(139, 92, 246, 0.04) 0%, rgba(239, 68, 68, 0.04) 100%);
            position: relative;
        }
        body.dark-theme .chat-messages-container {
            background-color: #0f172a !important;
            background-image: linear-gradient(135deg, rgba(139, 92, 246, 0.07) 0%, rgba(239, 68, 68, 0.07) 100%) !important;
        }
        .message-bubble {
            max-width: 80%;
            padding: 10px 14px 16px 14px;
            border-radius: 16px;
            font-size: 13px;
            line-height: 1.5;
            word-wrap: break-word;
            position: relative;
            box-shadow: 0 4px 15px rgba(0,0,0,0.03);
            border: 1px solid rgba(255, 255, 255, 0.4);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        }
        .message-incoming {
            background: rgba(255, 255, 255, 0.85);
            color: #1e293b;
            align-self: flex-start;
            border-bottom-left-radius: 4px;
        }
        body.dark-theme .message-incoming {
            background: rgba(30, 41, 59, 0.7);
            color: #f1f5f9;
            border-color: rgba(255, 255, 255, 0.05);
        }
        .message-outgoing {
            background: linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(239, 68, 68, 0.1) 100%);
            color: #1e293b;
            align-self: flex-end;
            border-bottom-right-radius: 4px;
            border-color: rgba(139, 92, 246, 0.25);
        }
        body.dark-theme .message-outgoing {
            background: linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, rgba(239, 68, 68, 0.18) 100%);
            color: #f8fafc;
            border-color: rgba(167, 139, 250, 0.25);
        }
        .message-time-meta {
            position: absolute;
            bottom: 3.5px;
            right: 10px;
            font-size: 9px;
            color: #64748b;
            display: flex;
            align-items: center;
            gap: 4px;
        }
        body.dark-theme .message-time-meta {
            color: #94a3b8;
        }
        .message-date-divider {
            align-self: center;
            background: rgba(255,255,255,0.9);
            color: #475569;
            font-size: 10px;
            font-weight: 600;
            padding: 4px 10px;
            border-radius: 20px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.03);
            margin: 12px 0;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border: 1px solid rgba(139, 92, 246, 0.1);
        }
        body.dark-theme .message-date-divider {
            background: #1e293b;
            color: #94a3b8;
            border-color: rgba(255, 255, 255, 0.05);
        }
        .chat-badge-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: #005c4b;
            color: #ffffff;
            font-size: 11px;
            font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: center;
            text-transform: uppercase;
            box-shadow: 0 1px 2px rgba(0,0,0,0.1);
        }
    `;
    document.head.appendChild(style);

    drawer.innerHTML = `
        <!-- Header -->
        <div style="padding: 16px 20px; border-bottom: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 18px; color: #8b5cf6;"><i class="fa-solid fa-comments"></i></span>
                <span style="font-size: 15px; font-weight: 700; font-family: var(--font-heading); color: var(--text-primary);">Team Workspace Chat</span>
            </div>
            <button id="dev-chat-close-btn" style="background: none; border: none; color: var(--text-muted); font-size: 16px; cursor: pointer; padding: 4px;"><i class="fa-solid fa-xmark"></i></button>
        </div>

        <!-- Two Columns Container -->
        <div style="display: flex; flex: 1; overflow: hidden; height: 100%;">
            
            <!-- Left Panel (Sidebar lists Channels & DMs) -->
            <div style="width: 180px; border-right: 1px solid var(--border-color); padding: 12px 6px; display: flex; flex-direction: column; gap: 14px; overflow-y: auto; background: rgba(0,0,0,0.015);">
                <!-- Search Box -->
                <div style="padding: 0 4px;">
                    <input type="text" id="chat-sidebar-search" placeholder="Search chats..." style="width: 100%; height: 28px; padding: 0 8px; font-size: 11.5px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); outline: none; box-sizing: border-box;">
                </div>
                <div>
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; padding-right: 4px;">
                        <label style="font-size: 9px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; padding-left: 6px; display: block; margin: 0;">Groups</label>
                        <button id="btn-create-custom-group" title="Create Custom Group" style="background: none; border: none; color: #8b5cf6; font-size: 11px; cursor: pointer; display: flex; align-items: center; justify-content: center; padding: 2px;"><i class="fa-solid fa-plus"></i></button>
                    </div>
                    <div id="chat-channels-list" style="display: flex; flex-direction: column; gap: 3px;">
                        <!-- Rendered dynamically -->
                    </div>
                </div>
                <div>
                    <label style="font-size: 9px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; padding-left: 6px; display: block; margin-bottom: 6px;">Direct Messages</label>
                    <div id="chat-dms-list" style="display: flex; flex-direction: column; gap: 3px;">
                        <!-- Rendered dynamically -->
                    </div>
                </div>
            </div>

            <!-- Right Panel (Active Chat Frame) -->
            <div style="flex: 1; display: flex; flex-direction: column; overflow: hidden;">
                <!-- Target Header -->
                <div style="padding: 10px 16px; border-bottom: 1px solid var(--border-color); background: rgba(255,255,255,0.01);">
                    <div id="chat-header-target-name" style="font-size: 13px; font-weight: 700; color: var(--text-primary);"># All Team Channel</div>
                    <div id="chat-header-target-desc" style="font-size: 10.5px; color: var(--text-muted); margin-top: 1.5px;">Public group conversation</div>
                </div>

                <!-- Messages Stream Viewport -->
                <div id="chat-messages-viewport" class="chat-messages-container" style="flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px;">
                    <!-- Messages will render here -->
                </div>

                <!-- Input box Footer -->
                <div style="padding: 12px 14px; border-top: 1px solid var(--border-color);">
                    <form id="dev-chat-send-form" style="display: flex; gap: 8px; width: 100%;">
                        <input type="text" id="dev-chat-input" placeholder="Type a message..." autocomplete="off" style="flex: 1; height: 36px; padding: 0 12px; font-size: 12.5px; border-radius: 20px; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); outline: none;">
                        <button type="submit" style="width: 36px; height: 36px; border-radius: 50%; background: #7c3aed; color: #fff; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 13px; flex-shrink: 0;"><i class="fa-solid fa-paper-plane"></i></button>
                    </form>
                </div>
            </div>

        </div>

        <!-- Custom Group Creation Modal Overlay -->
        <div id="custom-group-modal" style="display: none; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); backdrop-filter: blur(8px); z-index: 1001; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; font-family: var(--font-body);">
            <div style="background: var(--bg-primary, #ffffff); border: 1px solid var(--border-color); border-radius: 12px; width: 340px; padding: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); display: flex; flex-direction: column; gap: 14px;">
                <h4 style="margin: 0; font-family: var(--font-heading); color: var(--text-primary); font-size: 14px; font-weight: 700; display: flex; align-items: center; gap: 6px;"><i class="fa-solid fa-users-gear" style="color:#8b5cf6;"></i> Create Custom Group</h4>
                
                <div>
                    <label style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 5px;">Group Name</label>
                    <input type="text" id="custom-group-name-input" placeholder="e.g. Creative Review" style="width: 100%; height: 32px; padding: 0 10px; font-size: 12px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); outline: none; box-sizing: border-box;">
                </div>

                <div>
                    <label style="font-size: 10px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block; margin-bottom: 5px;">Select Members</label>
                    <input type="text" id="custom-group-member-search" placeholder="Search members..." style="width: 100%; height: 28px; padding: 0 8px; font-size: 11.5px; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-primary); outline: none; box-sizing: border-box; margin-bottom: 6px; font-family: var(--font-body);">
                    <div id="custom-group-members-checklist" style="max-height: 120px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; border: 1px solid var(--border-color); border-radius: 6px; padding: 8px; background: rgba(0,0,0,0.01);">
                        <!-- Filled dynamically -->
                    </div>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px;">
                    <button id="btn-custom-group-cancel" style="padding: 6px 12px; font-size: 11px; font-weight: 600; border-radius: 6px; border: 1px solid var(--border-color); background: var(--bg-primary); color: var(--text-muted); cursor: pointer;">Cancel</button>
                    <button id="btn-custom-group-submit" style="padding: 6px 12px; font-size: 11px; font-weight: 600; border-radius: 6px; border: none; background: #8b5cf6; color: #fff; cursor: pointer; display: flex; align-items: center; gap: 4px;"><i class="fa-solid fa-check"></i> Create</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(toggle);
    document.body.appendChild(drawer);
}

function setupChatChannelSwitchers() {
    // Render the channels & DMs list initially
    renderChatSidebarList("");

    // Bind search keypress listener
    const searchInput = document.getElementById("chat-sidebar-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            renderChatSidebarList(e.target.value.trim());
        });
    }
}

function renderChatSidebarList(filterText) {
    const channelsContainer = document.getElementById("chat-channels-list");
    const dmsContainer = document.getElementById("chat-dms-list");
    if (!channelsContainer || !dmsContainer) return;

    channelsContainer.innerHTML = "";
    dmsContainer.innerHTML = "";

    const query = filterText.toLowerCase();

    // 1. Build and Filter Group Channels list
    const allGroups = [
        { id: 'group_all', name: 'All Team', type: 'hashtag' },
        ...getClientList().map(c => ({ id: `group_${c}`, name: c, type: 'users' })),
        ...(state.customGroups || []).map(g => ({ id: g.id, name: g.name, type: 'people-group' }))
    ];

    allGroups.forEach(group => {
        if (query && !group.name.toLowerCase().includes(query)) return;

        const div = document.createElement("div");
        div.className = `chat-channel-item ${currentChatTarget === group.id ? 'active' : ''}`;
        div.setAttribute("data-target", group.id);
        div.innerHTML = `<i class="fa-solid fa-${group.type}" style="font-size: 10px;"></i> <span>${group.name}</span>`;
        
        div.addEventListener("click", (e) => {
            e.stopPropagation();
            currentChatTarget = group.id;
            updateChatHeaderUI();
            loadChatMessages();
            renderChatSidebarList(filterText); // Refresh active styling classes
        });
        channelsContainer.appendChild(div);
    });

    // Initialize activeChatDMs from localStorage if present
    if (!state.activeChatDMs || state.activeChatDMs.length === 0) {
        try {
            state.activeChatDMs = JSON.parse(localStorage.getItem("rvnl_active_chat_dms")) || [];
        } catch(e) {
            state.activeChatDMs = [];
        }
    }

    // 2. Direct Messages (Registered users)
    const allUsers = Object.keys(state.userPermissions || {}).filter(email => email !== state.currentUserEmail);
    
    if (query) {
        // Search Mode: Show all matching users to allow starting a new chat
        allUsers.forEach(email => {
            const shortName = email.split("@")[0];
            if (!shortName.toLowerCase().includes(query) && !email.toLowerCase().includes(query)) return;

            const div = document.createElement("div");
            div.className = `chat-channel-item ${currentChatTarget === email ? 'active' : ''}`;
            div.setAttribute("data-target", email);
            div.innerHTML = `<i class="fa-solid fa-circle" style="font-size: 6px; color: var(--text-muted); font-weight: 500;"></i> <span>${shortName} <span style="font-size: 8.5px; opacity:0.65; color:var(--accent-purple);">(add)</span></span>`;
            
            div.addEventListener("click", (e) => {
                e.stopPropagation();
                // Add to active DM list if not already present
                if (!state.activeChatDMs.includes(email)) {
                    state.activeChatDMs.push(email);
                    localStorage.setItem("rvnl_active_chat_dms", JSON.stringify(state.activeChatDMs));
                }
                currentChatTarget = email;
                
                // Clear search input box on selection
                const searchInput = document.getElementById("chat-sidebar-search");
                if (searchInput) searchInput.value = "";

                updateChatHeaderUI();
                loadChatMessages();
                renderChatSidebarList(""); // Refresh to normal view (with only active DMs)
            });
            dmsContainer.appendChild(div);
        });

        if (dmsContainer.children.length === 0) {
            dmsContainer.innerHTML = `<div style="padding: 6px; font-size: 10.5px; color: var(--text-muted);">No users found.</div>`;
        }
    } else {
        // Default Mode: Only show active pinned conversations
        state.activeChatDMs.forEach(email => {
            const shortName = email.split("@")[0];
            const div = document.createElement("div");
            div.className = `chat-channel-item ${currentChatTarget === email ? 'active' : ''}`;
            div.setAttribute("data-target", email);
            
            // Get unread count for this user
            const unread = (state.chatUnreadCounts && state.chatUnreadCounts[email]) || 0;
            const badgeHtml = unread > 0 
                ? `<span style="background:#10b981; color:#fff; font-size:9.5px; font-weight:700; border-radius:10px; padding:2px 6px; margin-left:auto; display:inline-block; line-height:1; min-width:10px; text-align:center;">${unread}</span>` 
                : '';

            div.innerHTML = `<i class="fa-solid fa-circle" style="font-size: 6px; color: ${unread > 0 ? '#10b981' : '#cbd5e1'};"></i> 
                             <span style="flex-grow:1; display:flex; align-items:center; justify-content:space-between;">${shortName} ${badgeHtml}</span>`;
            
            div.addEventListener("click", (e) => {
                e.stopPropagation();
                currentChatTarget = email;
                updateChatHeaderUI();
                loadChatMessages();
                renderChatSidebarList(""); // Refresh active styling
            });
            dmsContainer.appendChild(div);
        });

        if (state.activeChatDMs.length === 0) {
            dmsContainer.innerHTML = `<div style="padding: 8px 6px; font-size: 11px; color: var(--text-muted); line-height: 1.3; background: rgba(255,255,255,0.01); border: 1px dashed var(--border-color); border-radius: 6px; text-align: center;">Use search to start a DM</div>`;
        }
    }
}

function updateChatHeaderUI() {
    const titleEl = document.getElementById("chat-header-target-name");
    const descEl = document.getElementById("chat-header-target-desc");
    if (!titleEl || !descEl) return;

    if (currentChatTarget === 'group_all') {
        titleEl.textContent = "# All Team Channel";
        descEl.textContent = "General team group conversation";
    } else if (currentChatTarget.startsWith('group_custom_')) {
        const groupObj = (state.customGroups || []).find(g => g.id === currentChatTarget);
        if (groupObj) {
            titleEl.textContent = `👥 ${groupObj.name}`;
            const displayMembers = groupObj.members.map(m => m.split("@")[0]).join(", ");
            descEl.textContent = `Members: ${displayMembers}`;
        } else {
            titleEl.textContent = `👥 Custom Group`;
            descEl.textContent = `Custom group conversation`;
        }
    } else if (currentChatTarget.startsWith('group_')) {
        const clientName = currentChatTarget.replace('group_', '');
        titleEl.textContent = `👥 ${clientName} Room`;
        descEl.textContent = `Group discussion for ${clientName} campaign work`;
    } else {
        const userName = currentChatTarget.split("@")[0];
        titleEl.textContent = `💬 Direct: ${userName}`;
        descEl.textContent = `Private message thread with ${currentChatTarget}`;
    }
}

function loadChatMessages() {
    const viewport = document.getElementById("chat-messages-viewport");
    if (!viewport) return;

    // Run mark as read asynchronously in the background so it doesn't block the UI thread
    setTimeout(() => {
        markMessagesAsRead(currentChatTarget);
    }, 10);

    // Unsubscribe from previous listener if it exists
    if (chatUnsubscribe) {
        chatUnsubscribe();
    }

    // Initialize cache dictionary if missing
    if (!state.chatMessagesCache) {
        state.chatMessagesCache = {};
    }

    // WIPE OLD CHAT RENDER IMMEDIATELY and show cached messages if they exist
    if (state.chatMessagesCache[currentChatTarget]) {
        renderChatMessagesList(state.chatMessagesCache[currentChatTarget], viewport, true);
    } else {
        viewport.innerHTML = `<div style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%; font-size: 12.5px; color: var(--text-muted); gap: 10px; font-family: var(--font-body);">
            <i class="fa-solid fa-circle-notch fa-spin" style="font-size: 20px; color: #8b5cf6;"></i>
            <span>Connecting...</span>
        </div>`;
    }

    let queryRef = db.collection('rvnl_tracker').doc('chats_store').collection('messages');

    // Build filters depending on target type
    if (currentChatTarget === 'group_all') {
        queryRef = queryRef.where('target', '==', 'group_all');
    } else if (currentChatTarget.startsWith('group_')) {
        queryRef = queryRef.where('target', '==', currentChatTarget);
    } else {
        // DM private chat matches either senderA->recipientB or senderB->recipientA
        const threadId1 = `${state.currentUserEmail}_${currentChatTarget}`;
        const threadId2 = `${currentChatTarget}_${state.currentUserEmail}`;
        queryRef = queryRef.where('threadId', 'in', [threadId1, threadId2]);
    }

    let debounceTimer = null;
    let isFirstLoad = !state.chatMessagesCache[currentChatTarget] || state.chatMessagesCache[currentChatTarget].length === 0;

    chatUnsubscribe = queryRef.onSnapshot({ includeMetadataChanges: false }, snapshot => {
        if (snapshot.empty) {
            if (!state.chatMessagesCache[currentChatTarget] || state.chatMessagesCache[currentChatTarget].length === 0) {
                state.chatMessagesCache[currentChatTarget] = [];
                localStorage.setItem("rvnl_chat_messages_cache", JSON.stringify(state.chatMessagesCache));
                viewport.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 11.5px; padding-top: 30px; font-family:var(--font-body);">No messages here yet. Send a message to start!</div>`;
            }
            return;
        }

        // Convert snapshot to array of message objects
        const messagesList = [];
        snapshot.forEach(doc => {
            messagesList.push({
                id: doc.id,
                ...doc.data()
            });
        });

        // Sort new snapshot messages in-memory by timestamp
        messagesList.sort((a, b) => {
            const timeA = a.timestamp ? (a.timestamp.toDate ? a.timestamp.toDate().getTime() : new Date(a.timestamp).getTime()) : Date.now();
            const timeB = b.timestamp ? (b.timestamp.toDate ? b.timestamp.toDate().getTime() : new Date(b.timestamp).getTime()) : Date.now();
            return timeA - timeB;
        });

        // Get existing cached messages
        const existingCache = state.chatMessagesCache[currentChatTarget] || [];

        // Merge lists cleanly by message ID to prevent partial loads or jumps
        const mergedMap = new Map();
        existingCache.forEach(m => mergedMap.set(m.id, m));
        messagesList.forEach(m => mergedMap.set(m.id, m));

        // Re-sort the merged array
        const mergedList = Array.from(mergedMap.values());
        mergedList.sort((a, b) => {
            const timeA = a.timestamp ? (a.timestamp.toDate ? a.timestamp.toDate().getTime() : new Date(a.timestamp).getTime()) : Date.now();
            const timeB = b.timestamp ? (b.timestamp.toDate ? b.timestamp.toDate().getTime() : new Date(b.timestamp).getTime()) : Date.now();
            return timeA - timeB;
        });

        // Slice to render only the last 100 messages
        const recentMessages = mergedList.slice(-100);
        
        // Save back to local cache and disk
        state.chatMessagesCache[currentChatTarget] = recentMessages;
        localStorage.setItem("rvnl_chat_messages_cache", JSON.stringify(state.chatMessagesCache));

        // Render function
        const triggerRender = () => {
            // Force scroll if it's the initial load, or if a new message was appended
            const shouldForceScroll = isFirstLoad || (recentMessages.length > existingCache.length);
            renderChatMessagesList(recentMessages, viewport, shouldForceScroll);
            isFirstLoad = false; // Mark initial load complete only after rendering occurs
        };

        if (isFirstLoad) {
            // Debounce rendering during the first load sequence to collect multiple fast snapshots
            if (debounceTimer) clearTimeout(debounceTimer);
            debounceTimer = setTimeout(triggerRender, 150);
        } else {
            // Instant render for subsequent real-time updates
            triggerRender();
        }
    }, err => {
        console.error("Chat sync failed: ", err);
    });
}

async function sendChatMessage(text) {
    const threadId = (currentChatTarget && currentChatTarget.includes("@")) 
        ? `${state.currentUserEmail}_${currentChatTarget}` 
        : "";

    const nameRaw = state.currentUser || state.currentUserEmail || "User";
    const senderName = typeof nameRaw === 'string' ? nameRaw.split("<")[0].trim() : String(nameRaw);

    const payload = {
        text: text,
        senderEmail: state.currentUserEmail,
        senderName: senderName,
        target: currentChatTarget,
        threadId: threadId,
        read: false,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
        console.log("Attempting to send chat message payload:", payload);
        await db.collection('rvnl_tracker').doc('chats_store').collection('messages').add(payload);
        console.log("Message successfully written to Firestore.");
    } catch (err) {
        console.error("Error sending message to Firestore: ", err);
        alert("Failed to send message: " + err.message);
    }
}

function monitorUnreadMessageBadge() {
    if (!state.currentUserEmail) return;

    const drawer = document.getElementById("dev-chat-drawer");
    const toggleBtn = document.getElementById("dev-chat-toggle-btn");
    if (!drawer || !toggleBtn) return;

    db.collection('rvnl_tracker').doc('chats_store').collection('messages')
        .where('target', '==', state.currentUserEmail)
        .where('read', '==', false)
        .onSnapshot(snapshot => {
            const counts = {};
            let totalUnread = 0;
            let rosterChanged = false;
            const isDrawerOpen = drawer.classList.contains("active");

            snapshot.forEach(doc => {
                const msg = doc.data();
                const sender = msg.senderEmail;
                if (sender) {
                    // If we are actively viewing this chat, auto-read it in background
                    if (isDrawerOpen && currentChatTarget === sender) {
                        doc.ref.update({ read: true });
                        return; // Skip adding to unread count
                    }

                    counts[sender] = (counts[sender] || 0) + 1;
                    totalUnread++;

                    // Auto-pin DM: If sender is not in active DMs list, append dynamically
                    if (!state.activeChatDMs.includes(sender)) {
                        state.activeChatDMs.push(sender);
                        rosterChanged = true;
                    }
                }
            });

            if (rosterChanged) {
                localStorage.setItem("rvnl_active_chat_dms", JSON.stringify(state.activeChatDMs));
            }

            state.chatUnreadCounts = counts;

            // Update floating toggle button badge
            const unreadBadge = toggleBtn.querySelector(".chat-unread-badge");
            if (unreadBadge) {
                if (totalUnread > 0 && !isDrawerOpen) {
                    unreadBadge.textContent = totalUnread;
                    unreadBadge.style.display = "flex";
                } else {
                    unreadBadge.style.display = "none";
                }
            }

            // Re-render sidebar to display unread indicator badges next to DMs
            const searchInput = document.getElementById("chat-sidebar-search");
            const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
            renderChatSidebarList(query);
        }, err => {
            console.error("Unread message badge monitoring failed: ", err);
        });
}

async function markMessagesAsRead(target) {
    if (!target || !target.includes("@")) return; // Only apply read status checks for direct messages (DMs)
    if (!state.currentUserEmail) return;

    try {
        const unreadDocs = await db.collection('rvnl_tracker').doc('chats_store').collection('messages')
            .where('senderEmail', '==', target)
            .where('target', '==', state.currentUserEmail)
            .where('read', '==', false)
            .get();

        if (!unreadDocs.empty) {
            const batch = db.batch();
            unreadDocs.forEach(doc => {
                batch.update(doc.ref, { read: true });
            });
            await batch.commit();
            console.log(`Marked ${unreadDocs.size} messages from ${target} as read.`);
        }
    } catch (e) {
        console.error("Failed to mark messages as read: ", e);
    }
}

function renderChatMessagesList(messagesArray, viewport, forceScroll = false) {
    if (!viewport) return;
    viewport.innerHTML = "";

    let lastMessageDateStr = "";

    messagesArray.forEach(msg => {
        const isMe = msg.senderEmail === state.currentUserEmail;

        // 1. Calculate Date Divider
        let dateDividerHtml = "";
        const msgDate = msg.timestamp ? (msg.timestamp.toDate ? msg.timestamp.toDate() : new Date(msg.timestamp)) : new Date();
        const dateStr = msgDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        
        if (dateStr !== lastMessageDateStr) {
            lastMessageDateStr = dateStr;
            
            // Friendly today / yesterday labels
            const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            const tempYesterday = new Date();
            tempYesterday.setDate(tempYesterday.getDate() - 1);
            const yesterday = tempYesterday.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

            let label = dateStr;
            if (dateStr === today) label = "Today";
            else if (dateStr === yesterday) label = "Yesterday";

            dateDividerHtml = `<div class="message-date-divider">${label}</div>`;
        }

        // 2. Format Timestamp for bubble
        const timeStr = msgDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

        // 3. Sender badge for group chats
        let senderBadge = "";
        if (!isMe && (currentChatTarget.startsWith('group_') || currentChatTarget === 'group_all')) {
            const init = (msg.senderName || msg.senderEmail || "?").substring(0, 2);
            senderBadge = `<div style="display: flex; align-items: center; gap: 6px; margin-bottom: 2px; margin-left: 2px;">
                <div class="chat-badge-avatar" style="width:18px; height:18px; font-size:8px; background: rgba(139,92,246,0.15); border:1px solid rgba(139,92,246,0.3); color:#8b5cf6;">${init}</div>
                <span style="font-size: 10px; font-weight: 700; color: var(--accent-purple, #8b5cf6);">${msg.senderName || msg.senderEmail.split('@')[0]}</span>
            </div>`;
        }

        const row = document.createElement("div");
        row.style.cssText = "display: flex; flex-direction: column; width: 100%; margin-bottom: 6px;";
        
        // Build visual checkmarks for outgoing messages based on actual read status
        let checkmarks = '';
        if (isMe) {
            if (msg.read === true) {
                checkmarks = `<span style="color: #3b82f6; font-size: 9px;" title="Seen"><i class="fa-solid fa-check-double"></i></span>`;
            } else {
                checkmarks = `<span style="color: #94a3b8; font-size: 9px;" title="Delivered"><i class="fa-solid fa-check"></i></span>`;
            }
        }

        row.innerHTML = `
            ${dateDividerHtml}
            <div style="display: flex; flex-direction: column; align-items: ${isMe ? 'flex-end' : 'flex-start'}; width: 100%;">
                ${senderBadge}
                <div class="message-bubble ${isMe ? 'message-outgoing' : 'message-incoming'}">
                    <span style="padding-right: 45px; display: inline-block;">${msg.text}</span>
                    <div class="message-time-meta">
                        <span>${timeStr}</span>
                        ${checkmarks}
                    </div>
                </div>
            </div>
        `;
        viewport.appendChild(row);
    });

    // Auto Scroll to bottom (if forced, or if user is already looking at bottom history)
    const threshold = 180; // pixels from bottom
    const isNearBottom = (viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight) < threshold;

    if (forceScroll || isNearBottom || messagesArray.length <= 5) {
        // Execute synchronously before browser paint cycle to prevent snapping animations
        viewport.scrollTop = viewport.scrollHeight;
        
        // Execute a fast backup check to absorb lazy image loads or layouts
        setTimeout(() => {
            viewport.scrollTop = viewport.scrollHeight;
        }, 15);
    }
}

function setupCustomGroupModal() {
    const createBtn = document.getElementById("btn-create-custom-group");
    const modal = document.getElementById("custom-group-modal");
    const cancelBtn = document.getElementById("btn-custom-group-cancel");
    const submitBtn = document.getElementById("btn-custom-group-submit");
    const nameInput = document.getElementById("custom-group-name-input");
    const checklist = document.getElementById("custom-group-members-checklist");
    const searchInput = document.getElementById("custom-group-member-search");

    if (!createBtn || !modal || !cancelBtn || !submitBtn || !nameInput || !checklist || !searchInput) return;

    let selectedEmails = new Set();

    function renderChecklist(filterQuery = "") {
        checklist.innerHTML = "";
        const developers = Object.keys(state.userPermissions || {}).filter(email => email !== state.currentUserEmail);
        const filtered = developers.filter(email => {
            const shortName = email.split("@")[0].toLowerCase();
            return shortName.includes(filterQuery.toLowerCase()) || email.toLowerCase().includes(filterQuery.toLowerCase());
        });

        if (filtered.length === 0) {
            checklist.innerHTML = `<div style="font-size: 11px; color: var(--text-muted); padding: 4px;">No members match search.</div>`;
            return;
        }

        filtered.forEach(email => {
            const shortName = email.split("@")[0];
            const label = document.createElement("label");
            label.style.cssText = "display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--text-primary); cursor: pointer; padding: 2px 0;";
            
            const isChecked = selectedEmails.has(email) ? "checked" : "";
            label.innerHTML = `<input type="checkbox" value="${email}" ${isChecked} style="margin: 0;"> <span>${shortName} (${email})</span>`;
            
            // Listen for checks to update our Set
            const checkbox = label.querySelector("input");
            checkbox.addEventListener("change", () => {
                if (checkbox.checked) {
                    selectedEmails.add(email);
                } else {
                    selectedEmails.delete(email);
                }
            });

            checklist.appendChild(label);
        });
    }

    // Show Modal & load members list
    createBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        nameInput.value = "";
        searchInput.value = "";
        selectedEmails.clear();
        renderChecklist("");
        modal.style.display = "flex";
    });

    // Handle typing in search input
    searchInput.addEventListener("input", (e) => {
        renderChecklist(e.target.value.trim());
    });

    // Hide Modal
    cancelBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        modal.style.display = "none";
    });

    // Submit Group Creation to Firestore
    submitBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const name = nameInput.value.trim();
        if (!name) {
            alert("Please enter a group name.");
            return;
        }

        const members = [state.currentUserEmail, ...Array.from(selectedEmails)];

        if (members.length < 2) {
            alert("Please select at least one other member to create a group.");
            return;
        }

        const groupId = `group_custom_${Date.now()}`;
        const payload = {
            id: groupId,
            name: name,
            members: members,
            createdBy: state.currentUserEmail,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        try {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Creating...`;
            
            await db.collection('rvnl_tracker').doc('chats_store').collection('custom_groups').doc(groupId).set(payload);
            
            modal.style.display = "none";
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> Create`;
            
            // Switch target to new group
            currentChatTarget = groupId;
            updateChatHeaderUI();
            loadChatMessages();
        } catch (err) {
            console.error("Failed to create custom group: ", err);
            alert("Failed to create group: " + err.message);
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<i class="fa-solid fa-check"></i> Create`;
        }
    });
}

function monitorCustomGroups() {
    if (!state.currentUserEmail) return;

    db.collection('rvnl_tracker').doc('chats_store').collection('custom_groups')
        .where('members', 'array-contains', state.currentUserEmail)
        .onSnapshot(snapshot => {
            const groupsList = [];
            snapshot.forEach(doc => {
                groupsList.push({
                    id: doc.id,
                    ...doc.data()
                });
            });
            state.customGroups = groupsList;

            // Re-render sidebar to display new groups
            const searchInput = document.getElementById("chat-sidebar-search");
            const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
            renderChatSidebarList(query);
            
            // Update chat header UI in case current group details loaded or changed names
            updateChatHeaderUI();
        }, err => {
            console.error("Custom groups sync failed: ", err);
        });
}

// ==========================================
// RESOURCE & MEDIA HUB CORE UTILITIES
// ==========================================

const MOCK_PITCHES = {
    "RVNL": [
        { title: "RVNL Creative & Social Vision 2026", format: "PPTX", date: "July 2026", size: "12.4 MB" },
        { title: "Ad Campaign Media Plan", format: "PDF", date: "June 2026", size: "5.1 MB" }
    ],
    "Zoom": [
        { title: "Zoom Enterprise PR Proposal", format: "PPTX", date: "August 2026", size: "18.2 MB" },
        { title: "AI Search Brand Strategy", format: "PDF", date: "May 2026", size: "3.7 MB" }
    ],
    "default": [
        { title: "Candour Hub New Business Pitch", format: "PPTX", date: "August 2026", size: "14.5 MB" },
        { title: "General Branding Guidelines Proposal", format: "PDF", date: "July 2026", size: "6.2 MB" }
    ]
};

const MOCK_CASE_STUDIES = {
    "RVNL": [
        { title: "RVNL Engagement Optimization", duration: "3 Months", format: "PDF", size: "2.1 MB" },
        { title: "Creative Branding Impact Study", duration: "1 Year", format: "PDF", size: "10.4 MB" }
    ],
    "Zoom": [
        { title: "Zoom AEO Visibility Performance", duration: "1 Month", format: "PDF", size: "1.8 MB" },
        { title: "Generative Engine Audit Results", duration: "6 Months", format: "PDF", size: "8.5 MB" }
    ],
    "default": [
        { title: "Corporate PR Success Metrics", duration: "3 Months", format: "PDF", size: "1.5 MB" },
        { title: "Digital Campaign Annual Impact Report", duration: "1 Year", format: "PDF", size: "9.2 MB" }
    ]
};

const MOCK_LOGOS = {
    "RVNL": [
        { title: "RVNL Main Vector Logo", format: "PNG", url: "inputs/RVNL (R)logo_vector.png" },
        { title: "RVNL Dark Monochrome Emblem", format: "SVG", url: "inputs/RVNL (R)logo_vector.png" }
    ],
    "Dynpro": [
        { title: "Dynpro Main Logo", format: "PNG", url: "inputs/dynpro.png" }
    ],
    "8th Sin": [
        { title: "8th Sin Main Logo", format: "PNG", url: "inputs/8th sin.png" }
    ],
    "Greenshine Solar": [
        { title: "Greenshine Solar Primary Logo", format: "PNG", url: "inputs/Greenshine logo_final.png" }
    ],
    "default": [
        { title: "Candour Branding Badge (Light)", format: "PNG", url: "https://picsum.photos/100/100?random=1" },
        { title: "Candour Branding Badge (Dark)", format: "PNG", url: "https://picsum.photos/100/100?random=2" }
    ]
};

const MOCK_CREATIVE_ASSETS = {
    "RVNL": [
        { title: "RVNL Independence Day Social Grid", format: "PSD", date: "Aug 2026", size: "45.0 MB" },
        { title: "Canva Dashboard Templates Link", format: "LINK", date: "Aug 2026", size: "-" }
    ],
    "default": [
        { title: "General Social Media Mockup (Canva)", format: "LINK", date: "July 2026", size: "-" },
        { title: "Brand Presentation Vectors", format: "AI", date: "Aug 2026", size: "32.4 MB" }
    ]
};

const MOCK_PHOTOS = [
    { title: "Independence Day Campaign", url: "https://picsum.photos/300/200?random=101" },
    { title: "RVNL Leadership Roundtable Meet", url: "https://picsum.photos/300/200?random=102" },
    { title: "Creative Production Outdoor Shoot", url: "https://picsum.photos/300/200?random=103" },
    { title: "Collaborators Hub Sync Day", url: "https://picsum.photos/300/200?random=104" }
];

const MOCK_MOMS = [
    { title: "Q3 Strategy Alignment Sync", date: "15 Aug 2026", retention: "Active", days: "86 days remaining" },
    { title: "Campaign Deliverables Review", date: "02 Aug 2026", retention: "Active", days: "73 days remaining" },
    { title: "Project Onboarding Minutes (May)", date: "10 May 2026", retention: "Archived", days: "Moved to Archives" }
];

const MOCK_LEADERSHIP = [
    { name: "Executive Profile A", title: "Chief Communications Officer", avatar: "https://picsum.photos/100/100?random=201", bio: "Experienced corporate officer with over 15 years in strategic public relations and communication initiatives.", longBio: "Executive Profile A is the Chief Communications Officer. They specialize in corporate reputation management, crisis counseling, and investor relations." },
    { name: "Executive Profile B", title: "Creative Director", avatar: "https://picsum.photos/100/100?random=202", bio: "Visual storyteller overseeing creative design workflows across all print and digital brand assets.", longBio: "Executive Profile B is the Creative Director. They oversee design systems and brand guidelines, ensuring alignment with corporate visual identities." }
];

const MOCK_INFLUENCERS = [
    { name: "Influencer Alpha", platform: "Instagram", niche: "Tech & Gadgets", reach: "250K Followers", engagement: "4.2%" },
    { name: "Influencer Beta", platform: "YouTube", niche: "Lifestyle & Decor", reach: "500K Subscribers", engagement: "5.8%" },
    { name: "Influencer Gamma", platform: "Twitter/X", niche: "Corporate Finance", reach: "90K Followers", engagement: "3.1%" },
    { name: "Influencer Delta", platform: "LinkedIn", niche: "Startup Advisor", reach: "40K Connections", engagement: "6.5%" }
];

const MOCK_JOURNALISTS = [
    { name: "Journalist Alpha", outlet: "Publication A", beat: "Infrastructure & Railways", status: "Interview Scheduled" },
    { name: "Journalist Beta", outlet: "Publication B", beat: "Tech & Corporate Affairs", status: "Press Release Sent" },
    { name: "Journalist Gamma", outlet: "Publication C", beat: "Energy & Solar Power", status: "Article Published" },
    { name: "Journalist Delta", outlet: "Publication D", beat: "Investments & Finance", status: "Pitch Pending" }
];

function initResourceHubTab() {
    const activeClient = state.activeClient || "RVNL";
    const isPR = isPROnlyClient(activeClient);

    // 1. Hook up Sub-Tab Navigation inside the Hub
    document.querySelectorAll(".hub-tab-btn").forEach(btn => {
        btn.onclick = (e) => {
            const targetSubtab = btn.getAttribute("data-subtab");
            
            // Switch tabs styling
            document.querySelectorAll(".hub-tab-btn").forEach(b => {
                b.classList.remove("active");
                b.style.color = "var(--text-secondary)";
            });
            btn.classList.add("active");
            btn.style.color = "#ffffff";

            // Show content panels
            document.querySelectorAll(".hub-sub-content").forEach(pane => {
                pane.classList.add("hidden");
            });
            const activePane = document.getElementById(`hub-${targetSubtab}-content`);
            if (activePane) activePane.classList.remove("hidden");
        };
    });

    // 2. Populate Resource Library
    renderResourceLibrary(activeClient, isPR);

    // 3. Populate Contacts Database Table
    renderContactsDirectory(activeClient, isPR);
    const searchInput = document.getElementById("contacts-search-input");
    if (searchInput) {
        searchInput.oninput = (e) => {
            renderContactsDirectory(activeClient, isPR, e.target.value.trim().toLowerCase());
        };
    }

    // 4. Populate Google Drive Visual Tree
    renderDriveFolderTree(activeClient, isPR);

    // 5. Initialize Smart Drag & Drop Uploader Event Listeners
    initDriveUploader(activeClient, isPR);

    // 6. Bind Modal Backdrop & Close Button triggers once
    const bioModal = document.getElementById("bio-modal-overlay");
    if (bioModal) {
        bioModal.onclick = (e) => {
            if (e.target === bioModal) {
                bioModal.classList.add("hidden");
                bioModal.style.display = "none";
            }
        };
    }
    const closeBtn = document.getElementById("close-bio-modal");
    if (closeBtn) {
        closeBtn.onclick = () => {
            if (bioModal) {
                bioModal.classList.add("hidden");
                bioModal.style.display = "none";
            }
        };
    }

    const lightboxModal = document.getElementById("lightbox-modal-overlay");
    if (lightboxModal) {
        lightboxModal.onclick = (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.classList.add("hidden");
                lightboxModal.style.display = "none";
            }
        };
    }
    const closeLightboxBtn = document.getElementById("close-lightbox-modal");
    if (closeLightboxBtn) {
        closeLightboxBtn.onclick = () => {
            if (lightboxModal) {
                lightboxModal.classList.add("hidden");
                lightboxModal.style.display = "none";
            }
        };
    }
}

function renderResourceLibrary(client, isPR) {
    const grid = document.getElementById("library-grid-container");
    const leadershipGrid = document.getElementById("leadership-grid");
    if (!grid) return;

    let htmlContent = "";

    // Pitches Card
    const clientPitches = MOCK_PITCHES[client] || MOCK_PITCHES["default"];
    htmlContent += `
        <div class="library-card">
            <div class="card-icon"><i class="fa-solid fa-file-powerpoint"></i></div>
            <h4>Business Pitches</h4>
            <p>Pitch proposals, creative frameworks, and expansion decks mapped for this client.</p>
            <div style="margin-top: 12px; font-size: 11px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                ${clientPitches.map(p => `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="color: var(--text-primary); font-weight: 500; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; max-width: 170px;">${p.title}</span>
                        <button class="btn btn-text" style="font-size: 10px; padding: 2px 6px;" onclick="alert('Downloading: ${p.title}')"><i class="fa-solid fa-download"></i> ${p.format}</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Case Studies Card
    const clientCases = MOCK_CASE_STUDIES[client] || MOCK_CASE_STUDIES["default"];
    htmlContent += `
        <div class="library-card">
            <div class="card-icon"><i class="fa-solid fa-file-contract"></i></div>
            <h4>Case Studies</h4>
            <p>Detailed performance analytics and metrics archives detailing historic impact.</p>
            <div style="margin-top: 12px; font-size: 11px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                ${clientCases.map(c => `
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="color: var(--text-primary); font-weight: 500;">${c.title}</span>
                        <span style="color: var(--text-muted); font-size: 9px;">(${c.duration})</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    if (isPR) {
        // Press Release Kits Card (PR Only)
        htmlContent += `
            <div class="library-card">
                <div class="card-icon"><i class="fa-solid fa-newspaper"></i></div>
                <h4>Press Release Kits</h4>
                <p>Media boilerplate releases, spokespersons quotes, and distribution plans.</p>
                <div style="margin-top: 12px; font-size: 11px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="color: var(--text-primary); font-weight: 500;">Q3 Product Launch PR.docx</span>
                        <button class="btn btn-text" style="font-size: 10px;" onclick="alert('Downloading...')"><i class="fa-solid fa-download"></i></button>
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                        <span style="color: var(--text-primary); font-weight: 500;">Corporate Spokesperson Q&A.pdf</span>
                        <button class="btn btn-text" style="font-size: 10px;" onclick="alert('Downloading...')"><i class="fa-solid fa-download"></i></button>
                    </div>
                </div>
            </div>
        `;
    } else {
        // Logos & Brand Identity Card (Marketing Only)
        const clientLogos = MOCK_LOGOS[client] || MOCK_LOGOS["default"];
        htmlContent += `
            <div class="library-card">
                <div class="card-icon"><i class="fa-solid fa-circle-nodes"></i></div>
                <h4>Logos & Brand Identity</h4>
                <p>High-resolution company vector logos, style guides, and branding packages.</p>
                <div class="logo-asset-grid">
                    ${clientLogos.map(logo => `
                        <div class="logo-thumbnail-container" title="Open ${logo.title}" onclick="alert('Viewing logo: ${logo.title}')">
                            <img src="${logo.url}" alt="${logo.title}">
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Creative Assets & Templates Card (Marketing Only)
        const clientCreatives = MOCK_CREATIVE_ASSETS[client] || MOCK_CREATIVE_ASSETS["default"];
        htmlContent += `
            <div class="library-card">
                <div class="card-icon"><i class="fa-solid fa-palette"></i></div>
                <h4>Creative Templates</h4>
                <p>Canva workspace share links, raw PSD layouts, and video templates.</p>
                <div style="margin-top: 12px; font-size: 11px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                    ${clientCreatives.map(c => `
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                            <span style="color: var(--text-primary); font-weight: 500;">${c.title}</span>
                            ${c.format === "LINK" ? 
                                `<button class="btn btn-text" style="font-size: 10px; color: var(--accent-purple);" onclick="window.open('https://canva.com', '_blank')"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open</button>` : 
                                `<button class="btn btn-text" style="font-size: 10px;" onclick="alert('Downloading asset...')"><i class="fa-solid fa-download"></i> ${c.format}</button>`
                            }
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Photo Gallery Card (Marketing Only)
        htmlContent += `
            <div class="library-card">
                <div class="card-icon"><i class="fa-solid fa-images"></i></div>
                <h4>Photo Gallery</h4>
                <p>Event captures, product photographs, and campaign photo assets.</p>
                <div class="photo-gallery-grid">
                    ${MOCK_PHOTOS.map(p => `
                        <div class="photo-thumbnail-container" onclick="openPhotoLightbox('${p.url}', '${p.title}')">
                            <img src="${p.url}" alt="${p.title}" class="photo-thumbnail">
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    // MoMs Card (With Retention Auto-Archiving Rules)
    const retentionDays = isPR ? "90" : "60";
    htmlContent += `
        <div class="library-card">
            <div class="card-icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
            <span class="badge" style="background: rgba(239, 68, 68, 0.1); color: var(--accent-red);">${retentionDays}-Day Rule</span>
            <h4>Minutes of Meetings (MoMs)</h4>
            <p>MoM logs automatically archived to offline storage files after ${retentionDays} days.</p>
            <div style="margin-top: 12px; font-size: 11px; border-top: 1px solid var(--border-color); padding-top: 10px;">
                ${MOCK_MOMS.map(m => {
                    const isArchived = m.retention === "Archived";
                    const statusColor = isArchived ? "var(--text-muted)" : "var(--accent-green)";
                    return `
                        <div style="display: flex; flex-direction: column; margin-bottom: 8px;">
                            <div style="display: flex; justify-content: space-between;">
                                <span style="color: var(--text-primary); font-weight: 500;">${m.title}</span>
                                <span style="font-size: 9px; color: ${statusColor}; font-weight: bold;">${m.retention}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; font-size: 10px; color: var(--text-muted); margin-top: 1px;">
                                <span>Date: ${m.date}</span>
                                <span>${m.days}</span>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;

    grid.innerHTML = htmlContent;

    // Populate Leadership Profiles
    if (leadershipGrid) {
        leadershipGrid.innerHTML = MOCK_LEADERSHIP.map(leader => `
            <div class="leadership-card" onclick="openLeadershipBio('${leader.name}', '${leader.title}', '${leader.avatar}', '${leader.longBio.replace(/'/g, "\\'")}')">
                <img src="${leader.avatar}" alt="${leader.name}">
                <div>
                    <h4>${leader.name}</h4>
                    <p>${leader.title}</p>
                </div>
            </div>
        `).join('');
    }
}

function openLeadershipBio(name, title, avatar, longBio) {
    const modal = document.getElementById("bio-modal-overlay");
    if (!modal) return;

    document.getElementById("bio-modal-name").textContent = name;
    document.getElementById("bio-modal-title").textContent = title;
    document.getElementById("bio-modal-avatar").src = avatar;
    document.getElementById("bio-modal-text").textContent = longBio;

    modal.classList.remove("hidden");
    modal.style.display = "flex";
}
window.openLeadershipBio = openLeadershipBio;

function openPhotoLightbox(url, caption) {
    const lightbox = document.getElementById("lightbox-modal-overlay");
    if (!lightbox) return;

    document.getElementById("lightbox-modal-img").src = url;
    document.getElementById("lightbox-modal-caption").textContent = caption;

    lightbox.classList.remove("hidden");
    lightbox.style.display = "flex";
}
window.openPhotoLightbox = openPhotoLightbox;

function renderContactsDirectory(client, isPR, query = "") {
    const headerRow = document.getElementById("contacts-table-header");
    const bodyContainer = document.getElementById("contacts-table-body");
    const title = document.getElementById("contacts-table-title");
    if (!headerRow || !bodyContainer) return;

    if (isPR) {
        if (title) title.innerHTML = `<i class="fa-solid fa-users"></i> Journalist & Media Contacts Directory (PR Accounts)`;
        headerRow.innerHTML = `
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Journalist Name</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Publication</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Beat/Niche</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Pitch Status</th>
        `;

        const filtered = MOCK_JOURNALISTS.filter(j => 
            j.name.toLowerCase().includes(query) || 
            j.outlet.toLowerCase().includes(query) || 
            j.beat.toLowerCase().includes(query)
        );

        bodyContainer.innerHTML = filtered.map(j => `
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); font-weight: 600; color: var(--text-primary);">${j.name}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">${j.outlet}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">${j.beat}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color);"><span style="background: rgba(139,92,246,0.12); color: var(--accent-purple); font-size: 11px; padding: 3px 8px; border-radius: 20px; font-weight: 500;">${j.status}</span></td>
            </tr>
        `).join('');
    } else {
        if (title) title.innerHTML = `<i class="fa-solid fa-users"></i> Influencer & Creator Directory (Marketing Accounts)`;
        headerRow.innerHTML = `
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Influencer/Creator</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Platform</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Niche</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Reach</th>
            <th style="padding: 10px; border-bottom: 2px solid var(--border-color);">Engagement Rate</th>
        `;

        const filtered = MOCK_INFLUENCERS.filter(i => 
            i.name.toLowerCase().includes(query) || 
            i.niche.toLowerCase().includes(query) || 
            i.platform.toLowerCase().includes(query)
        );

        bodyContainer.innerHTML = filtered.map(i => `
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); font-weight: 600; color: var(--text-primary);">${i.name}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-secondary);"><i class="fa-brands fa-${i.platform.toLowerCase() === 'instagram' ? 'instagram' : (i.platform.toLowerCase() === 'youtube' ? 'youtube' : 'twitter')}"></i> ${i.platform}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-secondary);">${i.niche}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-secondary); font-weight: 500;">${i.reach}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--accent-green); font-weight: 600;">${i.engagement}</td>
            </tr>
        `).join('');
    }
}

function renderDriveFolderTree(client, isPR) {
    const treeElement = document.getElementById("drive-folder-tree");
    if (!treeElement) return;

    let treeHtml = `
        <div class="drive-node">
            <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-down"></i><i class="drive-node-icon fa-brands fa-google-drive" style="color: #4285f4;"></i><b>Google Drive Root (Storage)</b></span>
            <div class="drive-node">
                <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-down"></i><i class="drive-node-icon fa-solid fa-folder-open" style="color: #fbbc05;"></i><b>Clients</b></span>
                <div class="drive-node">
                    <span class="drive-node-title" style="color: var(--accent-purple);"><i class="drive-node-arrow fa-solid fa-chevron-down"></i><i class="drive-node-icon fa-solid fa-folder-open"></i><b>${client}</b></span>
    `;

    if (isPR) {
        treeHtml += `
                    <!-- PR Folders -->
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Pitches (2 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Case Studies (2 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Press Releases (2 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>MoMs (Auto-Archives Active)</span>
                    </div>
        `;
    } else {
        treeHtml += `
                    <!-- Marketing Folders -->
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Logos & Brand (2 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Photo Gallery (4 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Creative Assets (2 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>Pitches (2 files)</span>
                    </div>
                    <div class="drive-node">
                        <span class="drive-node-title"><i class="drive-node-arrow fa-solid fa-chevron-right"></i><i class="drive-node-icon fa-solid fa-folder" style="color: #ffca28;"></i>MoMs (Auto-Archives Active)</span>
                    </div>
        `;
    }

    treeHtml += `
                </div>
            </div>
        </div>
    `;

    treeElement.innerHTML = treeHtml;
}

function initDriveUploader(client, isPR) {
    const uploadZone = document.getElementById("mock-upload-zone");
    const fileInput = document.getElementById("mock-file-input");
    const statusDisplay = document.getElementById("upload-status-display");
    const filenameLabel = document.getElementById("upload-filename");
    const percentageLabel = document.getElementById("upload-percentage");
    const progressBar = document.getElementById("upload-progress-bar");
    const statusMsg = document.getElementById("upload-status-msg");

    if (!uploadZone || !fileInput) return;

    // Trigger click on zone to select file
    uploadZone.onclick = () => fileInput.click();

    // Drag-over styling
    uploadZone.ondragover = (e) => {
        e.preventDefault();
        uploadZone.style.background = "rgba(139, 92, 246, 0.08)";
    };
    uploadZone.ondragleave = () => {
        uploadZone.style.background = "rgba(139, 92, 246, 0.02)";
    };

    // File Drop
    uploadZone.ondrop = (e) => {
        e.preventDefault();
        uploadZone.style.background = "rgba(139, 92, 246, 0.02)";
        if (e.dataTransfer.files.length > 0) {
            handleMockUpload(e.dataTransfer.files[0], client, isPR);
        }
    };

    // File Input change
    fileInput.onchange = (e) => {
        if (fileInput.files.length > 0) {
            handleMockUpload(fileInput.files[0], client, isPR);
        }
    };

    function handleMockUpload(file, currentClient, isPRClient) {
        // Show status tracker
        if (statusDisplay) statusDisplay.style.display = "block";
        if (filenameLabel) filenameLabel.textContent = file.name;
        if (percentageLabel) percentageLabel.textContent = "0%";
        if (progressBar) progressBar.style.width = "0%";
        if (statusMsg) statusMsg.textContent = "Connecting to Google Drive...";

        let progress = 0;
        const uploadInterval = setInterval(() => {
            progress += 10;
            if (percentageLabel) percentageLabel.textContent = `${progress}%`;
            if (progressBar) progressBar.style.width = `${progress}%`;

            if (progress === 30) {
                if (statusMsg) statusMsg.textContent = `Authenticating storage permissions for ${currentClient}...`;
            } else if (progress === 60) {
                // Determine destination directory folder
                let folderDest = "Pitches";
                const ext = file.name.split('.').pop().toLowerCase();
                
                if (isPRClient) {
                    if (ext === "pdf" || ext === "doc" || ext === "docx") {
                        folderDest = "Press Releases";
                    }
                } else {
                    if (ext === "png" || ext === "jpg" || ext === "jpeg" || ext === "svg") {
                        folderDest = "Photo Gallery";
                    } else if (ext === "psd" || ext === "ai" || ext === "eps") {
                        folderDest = "Creative Assets";
                    }
                }
                if (statusMsg) statusMsg.textContent = `Routing to directory: Clients / ${currentClient} / ${folderDest}...`;
            } else if (progress === 100) {
                clearInterval(uploadInterval);
                if (statusMsg) statusMsg.textContent = "File uploaded successfully to Google Drive!";
                showToast("✅ Drive Sync Complete", `Successfully organized "${file.name}" into Google Drive clients folder.`, 5000);
                
                // Clear inputs
                fileInput.value = "";
            }
        }, 3000 / 10);
    }
}

// ====================================================
// AEO & GEO SEARCH ENGINE VISIBILITY (OTTERLY AI)
// ====================================================

let aeoSovChartInstance = null;

const OTTERLY_REPORT_IDS = {
    "RVNL": "01KZ32Y3BSH4E19NQHF9G31MGD",
    "Greenshine Solar": "01KYRVW7S2BDBG91PHW1PNEQX7",
    "Green Shine Solar": "01KYRVW7S2BDBG91PHW1PNEQX7",
    "Dynpro": "01M1SJB0BR957YATRQHM439DJZ",
    "Zoom": "01M4R1P76B5TP66WMNQXYX547B"
};

function getMonthDateRange(monthStr) {
    if (!monthStr) return { start: "2026-08-01", end: "2026-08-26" };
    const parts = monthStr.trim().split(/\s+/);
    if (parts.length !== 2) return { start: "2026-08-01", end: "2026-08-26" };
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const monthIdx = monthNames.indexOf(parts[0]);
    const year = parseInt(parts[1], 10);
    if (monthIdx === -1 || isNaN(year)) return { start: "2026-08-01", end: "2026-08-26" };
    
    const startMonth = String(monthIdx + 1).padStart(2, '0');
    const lastDay = new Date(year, monthIdx + 1, 0).getDate();
    return {
        start: `${year}-${startMonth}-01`,
        end: `${year}-${startMonth}-${String(lastDay).padStart(2, '0')}`
    };
}

async function updateAeoGeoAnalytics(selectedMonth, forceRefresh = false) {
    const sectionEl = document.getElementById("report-sec-aeo-geo");
    if (!sectionEl) return;
    
    // Only fetch if the Report Builder tab is active to save API pulls
    if (state.activeTab !== "reports") return;
    
    // Check if active client has an Otterly report mapped and monthly report chosen
    const periodType = document.getElementById("report-period-type") ? document.getElementById("report-period-type").value : "monthly";
    const reportId = OTTERLY_REPORT_IDS[state.activeClient];
    if (!reportId || periodType === "weekly") {
        sectionEl.style.display = "none";
        return;
    }
    
    sectionEl.style.display = "";
    
    const range = getMonthDateRange(selectedMonth);
    const todayStr = new Date().toISOString().slice(0, 10);
    const clientKey = (state.activeClient || 'RVNL').replace(/\s+/g, '_');
    const cacheKey = `otterly_cache_v3_${clientKey}_${range.start}_${range.end}_${todayStr}`;
    
    // UI elements references
    const competitorBody = document.getElementById("aeo-competitor-table-body");
    const citationsBody = document.getElementById("aeo-citations-table-body");
    const insightsEl = document.getElementById("aeo-geo-insights-content");
    
    // Check local storage cache
    if (forceRefresh !== true) {
        const cachedRaw = localStorage.getItem(cacheKey);
        if (cachedRaw) {
            try {
                const cache = JSON.parse(cachedRaw);
                
                // Render from cache
                renderOtterlyUI(cache.stats, cache.citStats, cache.chartData);
                
                // Set AI insights directly
                if (insightsEl && cache.geoInsightsHtml) {
                    insightsEl.innerHTML = cache.geoInsightsHtml;
                }
                
                console.log(`Loaded Otterly data for ${state.activeClient} from local cache.`);
                return;
            } catch (err) {
                console.warn("Failed to parse cached Otterly data:", err);
            }
        }
    }
    
    // Set loading indicator
    document.getElementById("aeo-metric-sov").textContent = "...";
    document.getElementById("aeo-metric-mentions").textContent = "...";
    document.getElementById("aeo-metric-position").textContent = "...";
    document.getElementById("aeo-metric-sources").textContent = "...";
    
    if (competitorBody) competitorBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:15px; color:#6b7280;">Loading competitor visibility for ${state.activeClient}...</td></tr>`;
    if (citationsBody) citationsBody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:15px; color:#6b7280;">Loading citation metrics...</td></tr>`;
    if (insightsEl) insightsEl.textContent = "Analyzing Otterly citation data and calculating GEO recommendations...";
    
    try {
        // Fetch stats
        const statsRes = await fetch(`/api/otterly?endpoint=stats&reportId=${reportId}&startDate=${range.start}&endDate=${range.end}&country=in`);
        const stats = await statsRes.json();
        
        // Fetch citations stats
        const citStatsRes = await fetch(`/api/otterly?endpoint=citations/stats&reportId=${reportId}&startDate=${range.start}&endDate=${range.end}&country=in`);
        const citStats = await citStatsRes.json();
        
        // Fetch engine stats
        const engines = ['chatgpt', 'perplexity', 'copilot'];
        const enginePromises = engines.map(eng => 
            fetch(`/api/otterly?endpoint=stats&reportId=${reportId}&startDate=${range.start}&endDate=${range.end}&country=in&engines=${eng}`)
                .then(r => r.json())
                .catch(() => ({}))
        );
        const engineResults = await Promise.all(enginePromises);
        
        const chartData = engines.map((eng, idx) => {
            const res = engineResults[idx];
            let brandMentions = 0;
            const bmList = res.allBrandsAnalysis?.brandMentions || [];
            const brandItem = bmList.find(b => b.isMainBrand || (b.brand && b.brand.toLowerCase() === state.activeClient.toLowerCase()));
            if (brandItem) {
                brandMentions = brandItem.mentions || 0;
            }
            return brandMentions;
        });
        
        // Render UI
        renderOtterlyUI(stats, citStats, chartData);
        
        // Generate recommendations
        await generateGeoRecommendations(stats.summary || {}, stats.allBrandsAnalysis?.brandMentions || [], citStats.citations || []);
        
        // Cache the newly fetched datasets along with the generated AI content
        const dataToCache = {
            stats,
            citStats,
            chartData,
            geoInsightsHtml: insightsEl ? insightsEl.innerHTML : ""
        };
        localStorage.setItem(cacheKey, JSON.stringify(dataToCache));
        
    } catch (e) {
        console.error("Failed to load Otterly data:", e);
        if (insightsEl) {
            insightsEl.innerHTML = `
                <div style="color: var(--accent-red); font-weight: 500;">
                    <i class="fa-solid fa-triangle-exclamation"></i> Failed to connect to Otterly API proxy. Please ensure the local python server is running and the API key is active.
                </div>
            `;
        }
    }
}

function renderOtterlyUI(stats, citStats, chartData) {
    const summary = stats.summary || {};
    document.getElementById("aeo-metric-sov").textContent = `${summary.shareOfVoice || 0}%`;
    document.getElementById("aeo-metric-mentions").textContent = Number(summary.totalMentions || 0).toLocaleString();
    document.getElementById("aeo-metric-position").textContent = Number(summary.averagePosition || 0).toFixed(2);
    document.getElementById("aeo-metric-sources").textContent = summary.totalSources || 0;
    
    // Render Competitors Table
    const competitorBody = document.getElementById("aeo-competitor-table-body");
    if (competitorBody) {
        competitorBody.innerHTML = "";
        const allMentionsList = stats.competitorBrandsAnalysis?.brandMentions || stats.allBrandsAnalysis?.brandMentions || [];
        allMentionsList.forEach(item => {
            const tr = document.createElement("tr");
            const isMain = item.isMainBrand;
            
            const sentiment = item.sentiment || {};
            const pos = sentiment.positive || 0;
            const neu = sentiment.neutral || 0;
            const neg = sentiment.negative || 0;
            const totalSent = pos + neu + neg;
            
            let nssText = "-";
            if (sentiment.nss !== undefined && sentiment.nss !== null) {
                nssText = `${sentiment.nss}%`;
            } else if (totalSent > 0) {
                nssText = `${Math.round(((pos - neg) / totalSent) * 100)}%`;
            }
            
            let splitHtml = `
                <div style="display: flex; justify-content: center; font-size: 11px; color: var(--text-muted);">
                    No sentiment data
                </div>
            `;
            
            if (totalSent > 0) {
                const posPct = ((pos / totalSent) * 100).toFixed(1);
                const neuPct = ((neu / totalSent) * 100).toFixed(1);
                const negPct = ((neg / totalSent) * 100).toFixed(1);
                
                splitHtml = `
                    <div style="display: flex; flex-direction: column; gap: 3px; padding: 2px 0;">
                        <div style="display: flex; height: 8px; border-radius: 4px; overflow: hidden; background: rgba(255,255,255,0.05); width: 100%; border: 1px solid rgba(255,255,255,0.05);">
                            <div style="background-color: #10b981; width: ${posPct}%;" title="Positive: ${posPct}% (${Number(pos).toLocaleString()})"></div>
                            <div style="background-color: #94a3b8; width: ${neuPct}%;" title="Neutral: ${neuPct}% (${Number(neu).toLocaleString()})"></div>
                            <div style="background-color: #ef4444; width: ${negPct}%;" title="Negative: ${negPct}% (${Number(neg).toLocaleString()})"></div>
                        </div>
                        <div style="display: flex; justify-content: space-between; width: 100%; font-size: 9px; color: var(--text-muted); line-height: 1;">
                            <span>${Math.round(posPct)}% 🙂</span>
                            <span>${Math.round(neuPct)}% 😐</span>
                            <span>${Math.round(negPct)}% 🙁</span>
                        </div>
                    </div>
                `;
            }
            
            tr.innerHTML = `
                <td style="font-weight: ${isMain ? 'bold' : 'normal'}; color: ${isMain ? 'var(--accent-purple)' : 'var(--text-primary)'}; padding: 6px 8px;">
                    ${item.brand} ${isMain ? `(${state.activeClient})` : ''}
                </td>
                <td style="text-align: right; font-weight: ${isMain ? 'bold' : 'normal'}; padding: 6px 8px;">${Number(item.mentions || 0).toLocaleString()}</td>
                <td style="text-align: right; font-weight: ${isMain ? 'bold' : 'normal'}; padding: 6px 8px;">${item.shareOfVoice || 0}%</td>
                <td style="text-align: right; font-weight: ${isMain ? 'bold' : 'normal'}; color: ${sentiment.nss > 0 ? '#10b981' : (sentiment.nss < 0 ? '#ef4444' : 'var(--text-primary)')}; padding: 6px 8px;">${nssText}</td>
                <td style="vertical-align: middle; padding: 6px 8px;">${splitHtml}</td>
            `;
            competitorBody.appendChild(tr);
        });
        if (allMentionsList.length === 0) {
            competitorBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:15px; color:#6b7280;">No competitor stats found.</td></tr>`;
        }
    }
    
    // Render Top Citation Sources Table
    const citationsBody = document.getElementById("aeo-citations-table-body");
    if (citationsBody) {
        citationsBody.innerHTML = "";
        const topCitations = citStats.citations || [];
        topCitations.slice(0, 8).forEach((item, index) => {
            const tr = document.createElement("tr");
            let hostname = "link";
            try {
                hostname = new URL(item.url).hostname;
            } catch(err) {
                hostname = item.url || "source";
            }
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        ${item.logoUrl ? `<img src="${item.logoUrl}" style="width: 16px; height: 16px; object-fit: contain; border-radius: 2px;">` : '<i class="fa-solid fa-globe" style="font-size: 12px; color: var(--text-muted);"></i>'}
                        <a href="${item.url}" target="_blank" style="color: var(--accent-blue); text-decoration: none; word-break: break-all;">
                            ${hostname}
                        </a>
                    </div>
                </td>
                <td style="text-align: right;">${item.currentCitations || 0}</td>
                <td style="text-align: right;">${(item.citationShare || 0).toFixed(2)}%</td>
            `;
            citationsBody.appendChild(tr);
        });
        if (topCitations.length === 0) {
            citationsBody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:15px; color:#6b7280;">No citation sources recorded.</td></tr>`;
        }
    }
    
    // Render Doughnut Chart
    const chartLabels = ['ChatGPT', 'Perplexity', 'Copilot'];
    const chartCanvas = document.getElementById('aeo-sov-chart');
    if (chartCanvas) {
        const ctx = chartCanvas.getContext('2d');
        if (aeoSovChartInstance) {
            aeoSovChartInstance.destroy();
        }
        
        aeoSovChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: chartLabels,
                datasets: [{
                    data: chartData,
                    backgroundColor: [
                        '#10b981',
                        '#3b82f6',
                        '#8b5cf6'
                    ],
                    borderWidth: 1,
                    borderColor: 'rgba(255, 255, 255, 0.1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#94a3b8',
                            font: {
                                family: 'Inter',
                                size: 11
                            },
                            boxWidth: 12
                        }
                    }
                }
            }
        });
    }
    
    // Populate textual values legend
    const legendContainer = document.getElementById("aeo-sov-values-legend");
    if (legendContainer) {
        legendContainer.innerHTML = "";
        const totalEngineMentions = chartData.reduce((a, b) => a + b, 0);
        const colors = ['#10b981', '#3b82f6', '#8b5cf6'];
        
        chartLabels.forEach((label, idx) => {
            const count = chartData[idx];
            const pct = totalEngineMentions > 0 ? ((count / totalEngineMentions) * 100).toFixed(1) : 0;
            
            const legendItem = document.createElement("div");
            legendItem.style.display = "flex";
            legendItem.style.alignItems = "center";
            legendItem.style.justifyContent = "space-between";
            legendItem.style.width = "100%";
            
            legendItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="display: inline-block; width: 10px; height: 10px; border-radius: 50%; background-color: ${colors[idx]};"></span>
                    <span style="font-weight: 500;">${label}</span>
                </div>
                <div style="font-weight: 600; color: var(--text-primary);">
                    ${Number(count).toLocaleString()} mentions (${pct}%)
                </div>
            `;
            legendContainer.appendChild(legendItem);
        });
    }
}

async function generateGeoRecommendations(summary, competitors, topCitations) {
    const insightsEl = document.getElementById("aeo-geo-insights-content");
    if (!insightsEl) return;

    const geminiKey = localStorage.getItem("rvnl_gemini_key");
    if (!geminiKey) {
        let staticGeoInsights = `
            <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px;">
                <li><strong>Optimize High-Influence Domain Citations</strong>: Leading referral portals and authoritative websites represent major RAG retrieval sources for LLMs. Maintain authoritative, up-to-date brand coverage across top referral sites.</li>
                <li><strong>Outperform Competitors in Category Share of Voice</strong>: Build targeted technical content and press announcements addressing common brand and industry inquiries across generative search engines.</li>
                <li><strong>RAG Alignment & Structured Content</strong>: Format online releases, case studies, and specs with clear headers and bullet points to improve ingestion rate by LLM retrieval pipelines (ChatGPT, Perplexity, Gemini).</li>
            </ul>
            <div class="no-print" style="margin-top: 12px; font-size: 11px; color: var(--text-muted); font-style: italic;">
                💡 Tip: Add a Gemini API Key in the settings tab to generate dynamic real-time AI recommendations.
            </div>
        `;
        insightsEl.innerHTML = staticGeoInsights;
        return;
    }

    const citationsStr = topCitations.slice(0, 5).map(c => `- ${c.url} (${c.currentCitations} citations)`).join("\n");
    const competitorsStr = competitors.slice(0, 4).map(c => `- ${c.brand}: ${c.shareOfVoice}% SOV`).join("\n");
    
    const prompt = `
You are a senior Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) strategist at Candour Communications.
Provide 3 highly actionable, bulleted recommendations (max 120 words total) for our client ${state.activeClient} to improve their search engine visibility and recommendation rate across LLMs (ChatGPT, Gemini, Perplexity).
Use the following Otterly brand visibility context:
- Share of Voice: ${summary.shareOfVoice || 0}%
- Total Mentions: ${summary.totalMentions || 0}
- Average Position: ${summary.averagePosition || 0}
- Top Competitors:
${competitorsStr}
- Top Cited Domains/URLs:
${citationsStr}

Format the response strictly as an HTML bulleted list (<ul> and <li> tags). Keep the tone professional, authoritative, and direct. Do not include any introduction or markdown blocks.
`;
    try {
        const aiText = await callGemini(geminiKey, prompt);
        insightsEl.innerHTML = aiText.trim();
    } catch (e) {
        console.error("Gemini GEO strategy generation failed:", e);
        insightsEl.innerHTML = `
            <ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px;">
                <li><strong>Optimize Core Citations</strong>: Leading digital portals represent major RAG retrieval sources for ${state.activeClient}. Maintain up-to-date brand information.</li>
                <li><strong>Acquire High-Authority Domain Citations</strong>: Target industry portals, news sites, and journals.</li>
            </ul>
        `;
    }
}

// Hook up GEO Refresh Button
const refreshGeoBtn = document.getElementById("btn-generate-geo-ai");
if (refreshGeoBtn) {
    refreshGeoBtn.addEventListener("click", async () => {
        const insightsEl = document.getElementById("aeo-geo-insights-content");
        if (insightsEl) insightsEl.textContent = "Regenerating GEO Strategy...";
        const selectedMonth = document.getElementById("report-month").value;
        await updateAeoGeoAnalytics(selectedMonth, true); // Force bypass local cache
    });
}





