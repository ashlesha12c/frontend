angular.module('maoriCulturalApp')
.constant('AppConfig', {
    API_BASE_URL: 'http://localhost:5000/api',
    UPLOAD_BASE_URL: 'http://localhost:5000/uploads',
    
    // Cultural categories and types
    ARTIFACT_CATEGORIES: [
        {id: 'carving', name: 'Carving (Whakairo)', name_mi: 'Whakairo'},
        {id: 'weaving', name: 'Weaving (Whatu)', name_mi: 'Whatu'},
        {id: 'ta_moko', name: 'Tā Moko', name_mi: 'Tā Moko'},
        {id: 'music', name: 'Music', name_mi: 'Puoro'},
        {id: 'storytelling', name: 'Storytelling', name_mi: 'Kōrero Tuku Iho'},
        {id: 'architecture', name: 'Architecture', name_mi: 'Hoahoa'},
        {id: 'ceremonial', name: 'Ceremonial', name_mi: 'Pure'},
        {id: 'other', name: 'Other', name_mi: 'Ētahi atu'}
    ],
    
    SITE_TYPES: [
        {id: 'marae', name: 'Marae', name_mi: 'Marae'},
        {id: 'pa_site', name: 'Pā Site', name_mi: 'Pā'},
        {id: 'burial_ground', name: 'Burial Ground (Urupa)', name_mi: 'Urupa'},
        {id: 'sacred_spring', name: 'Sacred Spring (Puna)', name_mi: 'Puna Tapu'},
        {id: 'historical', name: 'Historical Site', name_mi: 'Wāhi Hītori'},
        {id: 'cultural_landscape', name: 'Cultural Landscape', name_mi: 'Horanuku Ahurea'}
    ],
    
    SENSITIVITY_LEVELS: [
        {value: 'public', name: 'Public', name_mi: 'Tūmatanui'},
        {value: 'restricted', name: 'Restricted', name_mi: 'Whakaitihia'},
        {value: 'sensitive', name: 'Sensitive', name_mi: 'Māhaki'},
        {value: 'sacred', name: 'Sacred', name_mi: 'Tapu'}
    ],
    
    IWI_ORIGINS: [
        'Ngāpuhi', 'Ngāti Whātua', 'Tainui', 'Ngāti Porou', 'Ngāi Tahu',
        'Te Arawa', 'Ngāti Tūwharetoa', 'Whanganui', 'Ngāti Maniapoto',
        'Ngāti Kahungunu', 'Te Āti Awa', 'Taranaki', 'Ngāti Raukawa',
        'Waikato', 'Muriwhenua', 'Unknown', 'Multiple'
    ],
    
    REGIONS: [
        'Northland', 'Auckland', 'Waikato', 'Bay of Plenty', 'Gisborne',
        'Hawkes Bay', 'Taranaki', 'Manawatu-Whanganui', 'Wellington',
        'Nelson', 'Marlborough', 'West Coast', 'Canterbury', 'Otago', 'Southland'
    ],
    
    CONTENT_TYPES: [
        {id: 'article', name: 'Article', name_mi: 'Tuhinga'},
        {id: 'video', name: 'Video', name_mi: 'Ataata'},
        {id: 'audio', name: 'Audio', name_mi: 'Ororongo'},
        {id: 'document', name: 'Document', name_mi: 'Tuhinga'},
        {id: 'lesson', name: 'Lesson', name_mi: 'Akoranga'},
        {id: 'quiz', name: 'Quiz', name_mi: 'Whakamātautau'}
    ]
});