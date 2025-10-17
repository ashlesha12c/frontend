angular.module('maoriCulturalApp')
.service('PaymentService', ['$http', 'AppConfig', function($http, AppConfig) {
    return {
        getSubscriptionPlans: function(language) {
            return $http.get(AppConfig.API_BASE_URL + '/subscription/plans', {params: {language: language}});
        },
        
        createSubscription: function(planId, paymentMethodId) {
            return $http.post(AppConfig.API_BASE_URL + '/subscription/subscribe', {
                plan_id: planId,
                payment_method_id: paymentMethodId
            });
        },
        
        cancelSubscription: function() {
            return $http.post(AppConfig.API_BASE_URL + '/subscription/cancel');
        },
        
        getCurrentSubscription: function() {
            return $http.get(AppConfig.API_BASE_URL + '/subscription/current');
        }
    };
}]);