angular.module('maoriCulturalApp')
.directive('fileUpload', function() {
    return {
        restrict: 'E',
        scope: {
            onUpload: '&',
            accept: '@',
            multiple: '@',
            uploading: '='
        },
        template: `
            <div class="file-upload-area" 
                 ng-class="{'dragover': isDragover, 'uploading': uploading}"
                 ng-click="selectFiles()"
                 file-drop="onFilesSelect($files)">
                <div class="text-center" ng-if="!uploading">
                    <i class="fas fa-cloud-upload-alt fa-3x text-muted mb-3"></i>
                    <p class="mb-1">Click to upload or drag and drop</p>
                    <p class="text-muted small" ng-if="accept">Supported: {{accept}}</p>
                </div>
                <div class="text-center" ng-if="uploading">
                    <div class="loading-spinner mx-auto mb-3"></div>
                    <p>Uploading...</p>
                </div>
                <input type="file" 
                       style="display: none" 
                       ng-model="files"
                       accept="{{accept}}"
                       multiple="{{multiple}}"
                       ng-change="onFilesSelect(files)">
            </div>
        `,
        link: function(scope, element) {
            scope.isDragover = false;
            
            var fileInput = element.find('input')[0];
            
            scope.selectFiles = function() {
                fileInput.click();
            };
            
            scope.onFilesSelect = function(files) {
                if (!files || files.length === 0) return;
                
                if (scope.multiple !== 'true' && files.length > 1) {
                    alert('Please select only one file');
                    return;
                }
                
                scope.onUpload({files: files});
                
                // Reset file input
                fileInput.value = '';
            };
        }
    };
})
.directive('fileDrop', function() {
    return {
        restrict: 'A',
        link: function(scope, element, attrs) {
            element.on('dragover', function(e) {
                e.preventDefault();
                e.stopPropagation();
                scope.$apply(function() {
                    scope.isDragover = true;
                });
            });
            
            element.on('dragleave', function(e) {
                e.preventDefault();
                e.stopPropagation();
                scope.$apply(function() {
                    scope.isDragover = false;
                });
            });
            
            element.on('drop', function(e) {
                e.preventDefault();
                e.stopPropagation();
                scope.$apply(function() {
                    scope.isDragover = false;
                    var files = e.originalEvent.dataTransfer.files;
                    scope.onFilesSelect(files);
                });
            });
        }
    };
});