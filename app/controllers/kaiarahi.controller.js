angular.module('maoriCulturalApp')
.controller('KaiarahiController', ['$scope', 'AuthService', 'ArtifactService',
function($scope, AuthService, ArtifactService) {
    $scope.pendingArtifacts = [];
    $scope.verifiedArtifacts = [];
    $scope.loading = true;

    function loadKaiarahiData() {
        $scope.loading = true;
        
        // Load artifacts pending verification
        ArtifactService.getArtifacts({verified: false})
            .then(function(response) {
                $scope.pendingArtifacts = response.data.artifacts;
            });
        
        // Load recently verified artifacts
        ArtifactService.getArtifacts({verified: true, per_page: 10})
            .then(function(response) {
                $scope.verifiedArtifacts = response.data.artifacts;
                $scope.loading = false;
            })
            .catch(function(error) {
                $scope.error = 'Failed to load data';
                $scope.loading = false;
            });
    }

    $scope.verifyArtifact = function(artifact) {
        var notes = prompt('Enter verification notes:');
        if (notes) {
            ArtifactService.verifyArtifact(artifact.id, notes)
                .then(function(response) {
                    artifact.is_verified = true;
                    $scope.pendingArtifacts = $scope.pendingArtifacts.filter(function(a) {
                        return a.id !== artifact.id;
                    });
                    $scope.verifiedArtifacts.unshift(response.data.artifact);
                    alert('Artifact verified successfully');
                })
                .catch(function(error) {
                    alert('Failed to verify artifact: ' + error.data.error);
                });
        }
    };

    $scope.rejectArtifact = function(artifact) {
        var reason = prompt('Enter reason for rejection:');
        if (reason) {
            // Note: You would need to add a reject endpoint in your backend
            alert('Artifact rejection would be processed here');
        }
    };

    loadKaiarahiData();
}]);