// LocalStorage service for AngularJS
angular.module('maoriCulturalApp')
.factory('$localStorage', ['$window', function($window) {
    return {
        set: function(key, value) {
            $window.localStorage[key] = JSON.stringify(value);
        },
        get: function(key, defaultValue) {
            try {
                return $window.localStorage[key] ? JSON.parse($window.localStorage[key]) : defaultValue;
            } catch (e) {
                return defaultValue || null;
            }
        },
        remove: function(key) {
            delete $window.localStorage[key];
        },
        clear: function() {
            $window.localStorage.clear();
        }
    };
}]);

// Initialize any global JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Auto-hide alerts after 5 seconds
    setTimeout(function() {
        var alerts = document.querySelectorAll('.alert:not(.alert-permanent)');
        alerts.forEach(function(alert) {
            var bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        });
    }, 5000);

    // Prevent form submission on enter key in textareas
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName === 'TEXTAREA' && !e.shiftKey) {
            e.stopPropagation();
        }
    });
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

// Online/Offline detection
window.addEventListener('online', function() {
    showNotification('Connection restored', 'success');
});

window.addEventListener('offline', function() {
    showNotification('You are currently offline', 'warning');
});

function showNotification(message, type) {
    // Create a simple notification
    var alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-' + type + ' alert-dismissible fade show position-fixed';
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    // Auto remove after 5 seconds
    setTimeout(function() {
        if (alertDiv.parentNode) {
            alertDiv.parentNode.removeChild(alertDiv);
        }
    }, 5000);
}
// LocalStorage service for AngularJS
angular.module('maoriCulturalApp')
.factory('$localStorage', ['$window', function($window) {
    return {
        set: function(key, value) {
            $window.localStorage[key] = JSON.stringify(value);
        },
        get: function(key, defaultValue) {
            try {
                return $window.localStorage[key] ? JSON.parse($window.localStorage[key]) : defaultValue;
            } catch (e) {
                return defaultValue || null;
            }
        },
        remove: function(key) {
            delete $window.localStorage[key];
        },
        clear: function() {
            $window.localStorage.clear();
        }
    };
}]);

// Initialize any global JavaScript functionality
document.addEventListener('DOMContentLoaded', function() {
    // Remove loading indicator
    setTimeout(function() {
        var loadingElement = document.getElementById('initial-loading');
        if (loadingElement) {
            loadingElement.remove();
        }
    }, 1000);

    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Auto-hide alerts after 5 seconds
    setTimeout(function() {
        var alerts = document.querySelectorAll('.alert:not(.alert-permanent)');
        alerts.forEach(function(alert) {
            var bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        });
    }, 5000);
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});