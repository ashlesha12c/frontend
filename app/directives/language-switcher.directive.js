angular.module('maoriCulturalApp')
.directive('languageSwitcher', ['AuthService', function(AuthService) {
    return {
        restrict: 'E',
        template: `
            <div class="dropdown">
                <button class="btn btn-outline-light dropdown-toggle" type="button" data-bs-toggle="dropdown">
                    <i class="fas fa-language"></i>
                    {{currentLanguage === 'en' ? 'English' : 'Māori'}}
                </button>
                <ul class="dropdown-menu">
                    <li>
                        <a class="dropdown-item" href="#" ng-click="setLanguage('en')">
                            <i class="fas fa-language"></i> English
                            <i class="fas fa-check text-success ms-2" ng-if="currentLanguage === 'en'"></i>
                        </a>
                    </li>
                    <li>
                        <a class="dropdown-item" href="#" ng-click="setLanguage('mi')">
                            <i class="fas fa-language"></i> Te Reo Māori
                            <i class="fas fa-check text-success ms-2" ng-if="currentLanguage === 'mi'"></i>
                        </a>
                    </li>
                </ul>
            </div>
        `,
        link: function(scope) {
            scope.currentLanguage = AuthService.currentUser ? 
                AuthService.currentUser.preferred_language : 'en';
            
            scope.setLanguage = function(language) {
                AuthService.setLanguage(language)
                    .then(function() {
                        scope.currentLanguage = language;
                        window.location.reload(); // Refresh to apply language changes
                    })
                    .catch(function(error) {
                        alert('Failed to change language');
                    });
            };
        }
    };
}]);    