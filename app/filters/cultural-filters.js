angular.module('maoriCulturalApp')
.filter('capitalize', function() {
    return function(input) {
        return input ? input.charAt(0).toUpperCase() + input.slice(1).toLowerCase() : '';
    };
})
.filter('spaceCase', function() {
    return function(input) {
        return input ? input.replace(/([A-Z])/g, ' $1').replace(/^./, function(str) { return str.toUpperCase(); }) : '';
    };
})
.filter('maoriTranslate', function() {
    return function(input, language) {
        // Simple translation mapping - in real app, this would be more comprehensive
        var translations = {
            'public': { 'mi': 'Tūmatanui' },
            'restricted': { 'mi': 'Whakaitihia' },
            'sensitive': { 'mi': 'Māhaki' },
            'sacred': { 'mi': 'Tapu' },
            'carving': { 'mi': 'Whakairo' },
            'weaving': { 'mi': 'Whatu' },
            'marae': { 'mi': 'Marae' }
        };
        
        if (language === 'mi' && translations[input]) {
            return translations[input][language];
        }
        return input;
    };
})
.filter('fileSize', function() {
    return function(bytes) {
        if (!bytes) return '0 Bytes';
        var k = 1024;
        var sizes = ['Bytes', 'KB', 'MB', 'GB'];
        var i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };
})
.filter('range', function() {
    return function(input, min, max) {
        min = parseInt(min);
        max = parseInt(max);
        var result = [];
        for (var i = min; i <= max; i++) {
            result.push(i);
        }
        return result;
    };
})
.filter('trustHtml', ['$sce', function($sce) {
    return function(text) {
        return $sce.trustAsHtml(text);
    };
}]);