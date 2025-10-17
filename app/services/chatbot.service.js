angular.module('maoriCulturalApp')
.service('ChatbotService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        sendMessage: function(message, context) {
            return $http.post(AppConfig.API_BASE_URL + '/chatbot/query', {
                message: message,
                context: context
            });
        },
        
        getSessions: function() {
            return $http.get(AppConfig.API_BASE_URL + '/chatbot/sessions');
        },
        
        getSessionMessages: function(sessionId) {
            return $http.get(AppConfig.API_BASE_URL + '/chatbot/sessions/' + sessionId + '/messages');
        },
        
        getContexts: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/chatbot/contexts', {params: {language: language}});
        }
    };
}]);