angular.module('maoriCulturalApp')
.controller('ChatbotController', ['$scope', 'ChatbotService', 'AuthService',
function($scope, ChatbotService, AuthService) {
    $scope.messages = [];
    $scope.userInput = '';
    $scope.contexts = [];
    $scope.selectedContext = 'general';
    $scope.loading = false;
    $scope.sessions = [];
    
    function init() {
        loadContexts();
        loadSessions();
        
        // Add welcome message
        $scope.messages.push({
            type: 'bot',
            content: 'Kia ora! I am your Māori cultural heritage assistant. How can I help you today?',
            timestamp: new Date()
        });
    }
    
    function loadContexts() {
        ChatbotService.getContexts(AuthService.currentUser.preferred_language)
            .then(function(response) {
                $scope.contexts = response.data.contexts;
            });
    }
    
    function loadSessions() {
        ChatbotService.getSessions()
            .then(function(response) {
                $scope.sessions = response.data.sessions;
            });
    }
    
    $scope.sendMessage = function() {
        if (!$scope.userInput.trim()) return;
        
        var userMessage = {
            type: 'user',
            content: $scope.userInput,
            timestamp: new Date()
        };
        
        $scope.messages.push(userMessage);
        
        $scope.loading = true;
        ChatbotService.sendMessage($scope.userInput, $scope.selectedContext)
            .then(function(response) {
                var botMessage = {
                    type: 'bot',
                    content: response.data.response,
                    suggested_actions: response.data.suggested_actions,
                    artifacts: response.data.artifacts,
                    sites: response.data.sites,
                    timestamp: new Date()
                };
                
                $scope.messages.push(botMessage);
                $scope.userInput = '';
                $scope.loading = false;
                
                // Scroll to bottom
                setTimeout(function() {
                    var chatMessages = document.querySelector('.chat-messages');
                    if (chatMessages) {
                        chatMessages.scrollTop = chatMessages.scrollHeight;
                    }
                }, 100);
            })
            .catch(function(error) {
                var errorMessage = {
                    type: 'bot',
                    content: 'Sorry, I encountered an error. Please try again.',
                    timestamp: new Date()
                };
                $scope.messages.push(errorMessage);
                $scope.loading = false;
            });
    };
    
    $scope.handleKeyPress = function(event) {
        if (event.keyCode === 13 && !event.shiftKey) {
            event.preventDefault();
            $scope.sendMessage();
        }
    };
    
    $scope.selectSuggestion = function(suggestion) {
        $scope.userInput = suggestion;
        $scope.sendMessage();
    };
    
    $scope.clearChat = function() {
        if (confirm('Are you sure you want to clear the chat history?')) {
            $scope.messages = [{
                type: 'bot',
                content: 'Kia ora! I am your Māori cultural heritage assistant. How can I help you today?',
                timestamp: new Date()
            }];
        }
    };
    
    init();
}]);