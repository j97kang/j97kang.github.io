(function() {
  'use strict';

  var canvas = document.getElementById('research-map-canvas');
  if (!canvas) return;

  var context = canvas.getContext('2d');
  var detail = document.getElementById('map-detail');
  var world = { width: 1000, height: 700 };
  var colors = {
    focus: '#e6f7ff', research: '#a78bfa', method: '#38bdf8',
    experience: '#fbbf24', foundation: '#4ade80', output: '#fb7185'
  };
  var groupNames = {
    focus: 'Core', research: 'Research focus', method: 'Method',
    experience: 'Research experience', foundation: 'Foundation', output: 'Research output'
  };

  var nodes = [
    { id: 'me', label: 'Jaeyoung Kang', group: 'focus', x: 500, y: 350, r: 15, description: 'I combine neurogenetics and cognitive neuroscience with AI to study brain resilience in aging and neurodegeneration.' },
    { id: 'resilience', label: 'Brain Resilience', group: 'research', x: 500, y: 190, r: 13, description: 'Why do some people maintain memory and other cognitive abilities despite age-related changes or neurodegenerative disease?' },
    { id: 'neurogenetics', label: 'Neurogenetics', group: 'research', x: 370, y: 295, r: 11, description: 'I study how genetic differences may influence communication between brain cells and contribute to resilience.' },
    { id: 'cognition', label: 'Cognitive Neuroscience', group: 'research', x: 595, y: 295, r: 11, description: 'I study how brain networks support memory and why cognitive abilities change at different rates as people age.' },
    { id: 'ad', label: 'Alzheimer’s Disease & Aging', group: 'research', x: 370, y: 95, r: 10, description: 'Alzheimer’s disease is a central focus of my work on why people with similar levels of pathology can experience different changes in memory.' },
    { id: 'ai', label: 'Artificial Intelligence', group: 'method', x: 610, y: 88, r: 11, description: 'I use AI to look for relationships between genetic variation, protein profiles, brain imaging, and cognitive performance.' },
    { id: 'imaging', label: 'Multimodal Neuroimaging', group: 'method', x: 715, y: 190, r: 12, description: 'Integration of complementary imaging modalities to characterize brain structure, function, connectivity, and pathology.' },
    { id: 'multiomics', label: 'Multi-omic Analysis', group: 'method', x: 735, y: 135, r: 11, description: 'Integrative molecular analysis used to identify biological pathways and markers associated with brain resilience.' },
    { id: 'smri', label: 'Structural MRI', group: 'method', x: 800, y: 210, r: 7, description: 'Structural imaging used to quantify anatomy, morphology, and patterns of neurodegeneration.' },
    { id: 'fmri', label: 'Functional MRI', group: 'method', x: 810, y: 275, r: 7, description: 'Functional imaging used to study brain activity and large-scale network organization.' },
    { id: 'dti', label: 'DTI', group: 'method', x: 735, y: 340, r: 7, description: 'Diffusion tensor imaging used to characterize white-matter microstructure and structural connectivity.' },
    { id: 'pet', label: 'PET', group: 'method', x: 650, y: 370, r: 7, description: 'Molecular imaging used to examine neurodegenerative pathology and related biological processes.' },
    { id: 'kaist', label: 'KAIST · DBDL', group: 'experience', x: 330, y: 245, r: 11, description: 'At KAIST’s Decision Brain Dynamics Lab, I study brain resilience through neurogenetics and cognitive neuroscience.' },
    { id: 'sickkids', label: 'SickKids · Ibrahim Lab', group: 'experience', x: 230, y: 365, r: 11, description: 'Machine-learning research across pediatric epilepsy, neuroimaging, neuromodulation, intracranial EEG, and sleep.' },
    { id: 'vns', label: 'VNS Response Prediction', group: 'research', x: 100, y: 285, r: 8, description: 'Deep representation learning from preoperative T1-weighted MRI to predict response to vagus nerve stimulation.' },
    { id: 'paper', label: 'Nature Communications', group: 'output', x: 155, y: 185, r: 9, description: 'Co-authored the 2026 paper “A deep representation learning model to predict response to vagus nerve stimulation.”' },
    { id: 'sound', label: 'Sound2Sleep', group: 'output', x: 170, y: 410, r: 9, description: 'Award-winning capstone: a closed-loop auditory stimulation system designed to improve sleep in children with epilepsy.' },
    { id: 'waterloo', label: 'Waterloo BME', group: 'foundation', x: 410, y: 460, r: 12, description: 'BASc in Biomedical Engineering, providing an interdisciplinary foundation in physiology, engineering, computation, and design.' },
    { id: 'signals', label: 'Biomedical Signals', group: 'foundation', x: 315, y: 645, r: 8, description: 'Signal processing and systems thinking applied to physiological and neural data.' },
    { id: 'software', label: 'Software & Algorithms', group: 'foundation', x: 465, y: 650, r: 8, description: 'Programming, data structures, algorithms, and software development across Python, Java, C++, C#, and MATLAB.' },
    { id: 'stats', label: 'Statistics & ML', group: 'foundation', x: 590, y: 605, r: 8, description: 'Quantitative modelling, data science, pattern recognition, and predictive machine learning.' },
    { id: 'photo', label: 'PhotoMedicine Labs', group: 'experience', x: 720, y: 465, r: 10, description: 'Image-processing research in digital histology, stain normalization, and color deconvolution.' },
    { id: 'histology', label: 'Digital Histology', group: 'method', x: 810, y: 510, r: 7, description: 'Computational processing of tissue images to support reproducible and lower-cost cancer detection workflows.' },
    { id: 'huawei', label: 'Huawei', group: 'experience', x: 760, y: 370, r: 9, description: 'Application development, computer vision for human-behaviour detection, and few-shot class-incremental meta-learning on imaging data.' },
    { id: 'cv', label: 'Computer Vision', group: 'method', x: 835, y: 320, r: 7, description: 'Computer-vision algorithm development for detecting and analyzing human behaviour from imaging data.' },
    { id: 'appdev', label: 'Application Development', group: 'foundation', x: 830, y: 400, r: 7, description: 'Application development used to translate machine-learning and computer-vision methods into practical tools.' },
    { id: 'nrel', label: 'Neural Rehab Lab', group: 'experience', x: 340, y: 470, r: 9, description: 'Machine learning for freezing-of-gait prediction, LiDAR terrain recognition, multimodal sensor fusion, and patient-data protection.' },
    { id: 'fog', label: 'Freezing-of-Gait Prediction', group: 'research', x: 190, y: 455, r: 7, description: 'Machine-learning and deep-learning analysis of patient and wearable-sensor data to predict freezing of gait.' },
    { id: 'privacy', label: 'Encryption & Privacy', group: 'method', x: 500, y: 520, r: 7, description: 'Encryption and privacy-preserving representation algorithms designed to protect sensitive patient data.' },
    { id: 'eccc', label: 'Environment & Climate Change Canada', group: 'experience', x: 575, y: 590, r: 9, description: 'Machine-learning analysis of large meteorological datasets for weather-condition detection and precipitation-type prediction.' },
    { id: 'weather', label: 'Weather Detection', group: 'research', x: 650, y: 540, r: 7, description: 'Python classification models and data pipelines for detecting weather conditions from CSV and NetCDF data.' }
  ];

  var edges = [
    ['me','resilience'], ['me','kaist'], ['me','sickkids'], ['me','waterloo'], ['me','photo'], ['me','huawei'], ['me','nrel'],
    ['resilience','ad'], ['resilience','ai'], ['resilience','imaging'], ['resilience','multiomics'], ['kaist','resilience'], ['kaist','multiomics'],
    ['resilience','neurogenetics'], ['neurogenetics','multiomics'], ['neurogenetics','ai'],
    ['resilience','cognition'], ['cognition','imaging'], ['cognition','ai'],
    ['imaging','smri'], ['imaging','fmri'], ['imaging','dti'], ['imaging','pet'], ['ai','imaging'], ['ai','multiomics'], ['huawei','ai'], ['huawei','cv'], ['huawei','appdev'], ['cv','ai'],
    ['sickkids','vns'], ['vns','paper'], ['sickkids','sound'], ['vns','smri'], ['sound','signals'],
    ['waterloo','signals'], ['waterloo','software'], ['waterloo','stats'], ['software','ai'], ['stats','ai'],
    ['photo','histology'], ['photo','imaging'], ['nrel','signals'], ['nrel','ai'], ['nrel','fog'], ['nrel','privacy'], ['privacy','software'], ['eccc','stats'], ['eccc','weather']
  ];

  // Smaller, experience-specific concepts create the dense knowledge structure.
  var clusters = [
    { parent: 'resilience', group: 'research', radius: 88, start: -2.8, topics: [
      ['Cognitive Reserve', 'The capacity to preserve cognition despite age-related or pathological brain changes.'],
      ['Brain Reserve', 'Structural and biological resources that may buffer the effects of neurodegeneration.'],
      ['Brain Maintenance', 'Preservation of brain integrity across aging.'],
      ['Resilience Biomarkers', 'Measurable imaging and molecular indicators associated with preserved function.'],
      ['Cognitive Aging', 'Individual differences in cognitive trajectories across the lifespan.'],
      ['Neurodegeneration', 'Progressive structural, functional, and molecular changes affecting the brain.'],
      ['Precision Neuroscience', 'Integrating individual-level data to understand heterogeneous brain outcomes.']
    ]},
    { parent: 'multiomics', group: 'method', radius: 82, start: -2.9, topics: [
      ['Genomics', 'Analysis of genetic variation and its relationship to brain resilience and disease.'],
      ['Transcriptomics', 'Gene-expression information used to connect molecular activity with brain phenotypes.'],
      ['Epigenomics', 'Regulatory molecular changes that influence gene activity without altering DNA sequence.'],
      ['Proteomics', 'Protein-level measurements that provide insight into biological pathways and disease processes.'],
      ['Metabolomics', 'Small-molecule profiles that reflect ongoing biological and metabolic activity.'],
      ['GWAS', 'Genome-wide association analysis for identifying variants associated with complex traits.'],
      ['Polygenic Scores', 'Aggregated genetic effects used to characterize individual-level genetic propensity.'],
      ['Gene Expression', 'Quantifying transcriptional activity across genes, tissues, or cell types.'],
      ['Pathway Analysis', 'Interpreting molecular findings through biological systems and functional pathways.'],
      ['Cross-omic Integration', 'Combining molecular layers to identify convergent mechanisms of resilience.']
    ]},
    { parent: 'imaging', group: 'method', radius: 105, start: -.8, topics: [
      ['Cortical Thickness', 'Structural MRI measurement of cortical morphology and neurodegenerative change.'],
      ['Subcortical Volume', 'Quantification of deep-grey-matter and other subcortical structures.'],
      ['Functional Connectivity', 'Statistical relationships between brain regions and large-scale networks.'],
      ['White-matter Integrity', 'DTI-derived characterization of white-matter microstructure.'],
      ['Tractography', 'Reconstruction and analysis of structural white-matter pathways.'],
      ['Amyloid PET', 'Molecular imaging of amyloid pathology in Alzheimer’s disease.'],
      ['Tau PET', 'Molecular imaging of tau pathology and its spatial distribution.'],
      ['Image Registration', 'Spatial alignment of images across modalities, sessions, and participants.'],
      ['Segmentation', 'Automated delineation of brain tissues and anatomical structures.'],
      ['Harmonization', 'Reducing non-biological variation across scanners, sites, and acquisition protocols.'],
      ['Connectomics', 'Network-level analysis of structural and functional brain organization.'],
      ['Multimodal Fusion', 'Joint analysis of complementary imaging modalities.']
    ]},
    { parent: 'ai', group: 'method', radius: 112, start: -2.2, topics: [
      ['Deep Learning', 'Neural-network methods for learning complex representations from high-dimensional data.'],
      ['Representation Learning', 'Learning compact features that capture meaningful variation in imaging and other data.'],
      ['CNNs', 'Convolutional neural networks for spatial and imaging-based pattern recognition.'],
      ['Transformers', 'Attention-based architectures for learning relationships across complex inputs.'],
      ['VQ-VAE', 'Vector-quantized autoencoding for compact whole-brain representation learning.'],
      ['Transfer Learning', 'Adapting learned representations to new datasets and prediction problems.'],
      ['Few-shot Learning', 'Learning new classes or tasks from limited labelled examples.'],
      ['Meta-learning', 'Learning strategies that enable rapid adaptation across tasks.'],
      ['Support Vector Machines', 'Margin-based classification used with learned neuroimaging representations.'],
      ['Model Interpretability', 'Methods for understanding the biological and spatial basis of predictions.'],
      ['Grad-CAM', 'Gradient-based localization of image regions contributing to model output.'],
      ['SHAP', 'Feature-attribution methods for interpreting model decisions.'],
      ['Cross-validation', 'Robust evaluation of model generalization across samples and sites.'],
      ['Feature Selection', 'Identifying informative variables while controlling model complexity.']
    ]},
    { parent: 'sickkids', group: 'research', radius: 84, start: 2.2, topics: [
      ['Pediatric Epilepsy', 'Clinical context linking neuroimaging, electrophysiology, sleep, and neuromodulation.'],
      ['Neuromodulation', 'Therapeutic modulation of neural systems to improve clinical outcomes.'],
      ['Intracranial EEG', 'Direct electrophysiological recordings used to study neural activity and behaviour.'],
      ['ECoG', 'Electrocorticography recordings acquired from electrodes placed on the cortical surface.'],
      ['SEEG', 'Stereoelectroencephalography recordings acquired from depth electrodes.'],
      ['Slow-wave Sleep', 'Sleep oscillations targeted by closed-loop auditory stimulation.'],
      ['Pink-noise Stimulation', 'Phase-targeted auditory stimulation delivered during slow-wave sleep.'],
      ['Cognitive Testing', 'Interactive assessments designed to measure cognition in pediatric populations.']
    ]},
    { parent: 'nrel', group: 'method', radius: 78, start: 1.5, topics: [
      ['LiDAR', 'Depth-sensing data used for terrain recognition and wearable context awareness.'],
      ['PointNet', 'Point-cloud deep-learning architecture applied to terrain classification.'],
      ['RangeNet++', 'Range-image segmentation architecture evaluated for LiDAR terrain recognition.'],
      ['Wearable Sensors', 'Mobile sensing used to characterize movement and neurological symptoms.'],
      ['Sensor Fusion', 'Combining complementary signals for context-aware neurological assessment.'],
      ['Patient-data Security', 'Technical safeguards for privacy-preserving analysis of sensitive data.']
    ]},
    { parent: 'photo', group: 'method', radius: 76, start: -.4, topics: [
      ['Digital Pathology', 'Computational analysis of tissue images for biomedical research.'],
      ['Stain Normalization', 'Correcting staining variation to improve consistency across tissue images.'],
      ['Color Deconvolution', 'Separating tissue-stain components for more precise image analysis.'],
      ['Skin Histology', 'Microscopy-based analysis of skin tissue and its cellular structure.'],
      ['Cancer Detection', 'Image-processing workflows designed to support tissue-based cancer analysis.']
    ]},
    { parent: 'huawei', group: 'method', radius: 72, start: -1.5, topics: [
      ['Human Behaviour Detection', 'Computer-vision analysis for recognizing patterns of human behaviour.'],
      ['Class-incremental Learning', 'Learning new classes while retaining performance on previous classes.'],
      ['Catastrophic Forgetting', 'The loss of previously learned knowledge during sequential model updates.'],
      ['PyTorch', 'Primary deep-learning framework used for modelling and experimentation.'],
      ['CUDA', 'GPU acceleration used to train and optimize deep-learning models.']
    ]},
    { parent: 'eccc', group: 'method', radius: 70, start: -.7, topics: [
      ['Precipitation Type', 'Classification of rain, snow, and other precipitation conditions.'],
      ['Meteorological Data', 'Large-scale atmospheric and weather observations used for analysis.'],
      ['NetCDF', 'Scientific data format used for multidimensional meteorological datasets.'],
      ['Xarray', 'Label-aware Python analysis of multidimensional scientific data.'],
      ['Data Pipelines', 'Reproducible preprocessing and analysis workflows for weather data.']
    ]},
    { parent: 'waterloo', group: 'foundation', radius: 92, start: .35, topics: [
      ['Biomedical Engineering', 'Interdisciplinary training across biology, engineering, computation, and design.'],
      ['Neuroengineering', 'Engineering approaches to understanding and interacting with neural systems.'],
      ['Physiology', 'Biological foundation for interpreting human health and disease.'],
      ['Signal Processing', 'Quantitative processing and interpretation of physiological signals.'],
      ['Data Structures', 'Computational organization and efficient manipulation of data.'],
      ['Algorithms', 'Systematic methods for computation, modelling, and problem-solving.'],
      ['Human-centred Design', 'Designing technologies around clinical and end-user needs.'],
      ['Rapid Prototyping', 'Iterative development and testing of software and biomedical systems.'],
      ['Co-operative Education', 'Applied technical experience across research, industry, and public service.']
    ]}
  ];

  function addSubtopics() {
    clusters.forEach(function(cluster) {
      var parent = nodes.find(function(node) { return node.id === cluster.parent; });
      cluster.topics.forEach(function(topic, index) {
        var ring = index > 7 ? 1.42 : 1;
        var angle = cluster.start + (index % 8) * (Math.PI * 2 / 8);
        var id = cluster.parent + '-topic-' + index;
        nodes.push({
          id: id, label: topic[0], description: topic[1], group: cluster.group,
          x: Math.max(70, Math.min(930, parent.x + Math.cos(angle) * cluster.radius * ring)),
          y: Math.max(65, Math.min(650, parent.y + Math.sin(angle) * cluster.radius * ring)),
          r: 4.2, minor: true
        });
        edges.push([cluster.parent, id]);
      });
    });
  }

  function seededRandomFactory(seed) {
    return function() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  }

  function insideBrain(x, y) {
    var cerebrum = Math.pow((x - 485) / 385, 2) + Math.pow((y - 285) / 225, 2) < 1;
    var frontalLobe = Math.pow((x - 205) / 135, 2) + Math.pow((y - 310) / 155, 2) < 1;
    var cerebellum = Math.pow((x - 720) / 150, 2) + Math.pow((y - 490) / 92, 2) < 1;
    var brainstem = y >= 455 && y <= 650 && x >= 535 + (y - 455) * .08 && x <= 625 + (y - 455) * .2;
    return cerebrum || frontalLobe || cerebellum || brainstem;
  }

  function addBrainField() {
    var random = seededRandomFactory(8152001);
    var ambient = [];
    var boundarySets = [];
    var groups = ['research', 'method', 'experience', 'foundation', 'output'];
    var attempts = 0;
    while (ambient.length < 210 && attempts < 4000) {
      attempts++;
      var x = 55 + random() * 890;
      var y = 55 + random() * 585;
      if (!insideBrain(x, y)) continue;
      var node = { id: 'neural-point-' + ambient.length, label: '', description: '', group: groups[Math.floor(random() * groups.length)], x: x, y: y, r: 1.2 + random() * 1.7, ambient: true };
      ambient.push(node); nodes.push(node);
    }

    function boundaryNode(x, y, set) {
      var node = { id: 'brain-boundary-' + nodes.length, label: '', description: '', group: 'method', x: x, y: y, r: 1.7 + random(), ambient: true, boundary: true };
      ambient.push(node); nodes.push(node); set.push(node.id);
    }

    var cerebrumBoundary = [];
    for (var c = 0; c < 105; c++) {
      var angle = Math.PI * 2 * c / 105;
      var ripple = 1 + .028 * Math.sin(angle * 7) + .016 * Math.sin(angle * 13);
      boundaryNode(485 + Math.cos(angle) * 385 * ripple, 285 + Math.sin(angle) * 225 * ripple, cerebrumBoundary);
    }
    boundarySets.push(cerebrumBoundary);

    var frontalBoundary = [];
    for (var f = 0; f < 38; f++) {
      var frontAngle = Math.PI * 2 * f / 38;
      boundaryNode(205 + Math.cos(frontAngle) * 135, 310 + Math.sin(frontAngle) * 155, frontalBoundary);
    }
    boundarySets.push(frontalBoundary);

    var cerebellumBoundary = [];
    for (var b = 0; b < 48; b++) {
      var backAngle = Math.PI * 2 * b / 48;
      boundaryNode(720 + Math.cos(backAngle) * 150, 490 + Math.sin(backAngle) * 92, cerebellumBoundary);
    }
    boundarySets.push(cerebellumBoundary);

    var stemBoundary = [];
    for (var s = 0; s <= 14; s++) boundaryNode(548 + s * 1.1, 460 + s * 13, stemBoundary);
    for (var sr = 14; sr >= 0; sr--) boundaryNode(625 + sr * 2.2, 460 + sr * 13, stemBoundary);
    boundarySets.push(stemBoundary);

    boundarySets.forEach(function(set) {
      set.forEach(function(id, index) { edges.push([id, set[(index + 1) % set.length]]); });
    });

    ambient.forEach(function(node) {
      var nearest = nodes.filter(function(other) { return other !== node; }).map(function(other) {
        return { id: other.id, distance: Math.hypot(node.x - other.x, node.y - other.y) };
      }).filter(function(item) { return item.distance < 82; }).sort(function(a, b) { return a.distance - b.distance; });
      if (nearest[0]) edges.push([node.id, nearest[0].id]);
      if (nearest[1] && random() > .28) edges.push([node.id, nearest[1].id]);
      if (nearest[2] && random() > .72) edges.push([node.id, nearest[2].id]);
    });
  }

  function constrainTopicsToBrain() {
    nodes.forEach(function(node) {
      var attempts = 0;
      while (!insideBrain(node.x, node.y) && attempts < 24) {
        node.x = node.x * .9 + 485 * .1;
        node.y = node.y * .9 + 285 * .1;
        attempts++;
      }
    });
  }

  addSubtopics();
  constrainTopicsToBrain();
  addBrainField();

  var lookup = {};
  nodes.forEach(function(node) { lookup[node.id] = node; });
  var view = { scale: 1, x: 0, y: 0 };
  var pointer = { x: 0, y: 0, down: false, moved: false };
  var draggedNode = null;
  var hoveredNode = null;
  var selectedNode = null;
  var pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  function fitView() {
    var width = canvas.clientWidth;
    var height = canvas.clientHeight;
    view.scale = Math.min(width / world.width, height / world.height) * 0.93;
    view.x = (width - world.width * view.scale) / 2;
    view.y = (height - world.height * view.scale) / 2;
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    canvas.width = Math.round(rect.width * pixelRatio);
    canvas.height = Math.round(rect.height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    fitView();
    draw();
    if (selectedNode && detail.classList.contains('is-visible')) positionDetail(screenPosition(selectedNode));
  }

  function screenPosition(node) {
    return { x: node.x * view.scale + view.x, y: node.y * view.scale + view.y };
  }

  function worldPosition(x, y) {
    return { x: (x - view.x) / view.scale, y: (y - view.y) / view.scale };
  }

  function nodeAt(x, y) {
    // Small touch targets overlap at low zoom. Prefer the closest topic.
    var closest = null;
    var bestDistance = Infinity;
    nodes.forEach(function(node) {
      if (node.ambient) return;
      var point = screenPosition(node);
      var distance = Math.hypot(x - point.x, y - point.y);
      if (distance <= Math.max(node.r * view.scale, 9) + 7 && distance < bestDistance) {
        closest = node;
        bestDistance = distance;
      }
    });
    return closest;
  }

  function connectedTo(node) {
    if (!node) return {};
    var connected = {};
    connected[node.id] = true;
    edges.forEach(function(edge) {
      if (edge[0] === node.id) connected[edge[1]] = true;
      if (edge[1] === node.id) connected[edge[0]] = true;
    });
    return connected;
  }

  function drawGrid(width, height) {
    context.save();
    for (var i = 0; i < 85; i++) {
      var x = (i * 137.5) % width;
      var y = (i * 83.3) % height;
      context.fillStyle = 'rgba(148, 163, 184,' + (0.07 + (i % 4) * 0.02) + ')';
      context.beginPath(); context.arc(x, y, (i % 3) * 0.35 + 0.45, 0, Math.PI * 2); context.fill();
    }
    context.restore();
  }

  function drawBrainShape() {
    context.save();
    context.translate(view.x, view.y);
    context.scale(view.scale, view.scale);
    context.beginPath();
    context.moveTo(110, 310);
    context.bezierCurveTo(92, 230, 128, 160, 205, 130);
    context.bezierCurveTo(255, 62, 370, 45, 470, 62);
    context.bezierCurveTo(580, 38, 720, 74, 805, 160);
    context.bezierCurveTo(875, 220, 900, 325, 850, 395);
    context.bezierCurveTo(830, 420, 810, 438, 785, 448);
    context.bezierCurveTo(858, 460, 882, 515, 835, 555);
    context.bezierCurveTo(790, 592, 690, 590, 640, 548);
    context.bezierCurveTo(620, 535, 605, 520, 590, 503);
    context.lineTo(665, 650);
    context.lineTo(585, 610);
    context.lineTo(545, 495);
    context.bezierCurveTo(475, 520, 375, 525, 292, 495);
    context.bezierCurveTo(205, 475, 145, 430, 125, 375);
    context.bezierCurveTo(103, 360, 98, 335, 110, 310);
    context.closePath();
    context.fillStyle = 'rgba(56, 189, 248, .018)';
    context.fill();
    context.strokeStyle = 'rgba(125, 211, 252, .16)';
    context.lineWidth = 1.3 / view.scale;
    context.stroke();

    context.beginPath();
    var folds = [
      [165,205,250,130,360,150], [130,285,260,215,390,240], [140,365,255,300,395,335],
      [205,445,330,395,455,430], [310,120,430,95,535,135], [400,205,530,150,665,185],
      [430,290,570,225,735,270], [455,380,610,315,790,350], [520,455,640,405,760,425],
      [660,475,735,445,820,480], [660,520,735,490,820,525]
    ];
    context.strokeStyle = 'rgba(148, 163, 184, .075)';
    context.lineWidth = 1 / view.scale;
    folds.forEach(function(fold) {
      context.beginPath(); context.moveTo(fold[0], fold[1]);
      context.quadraticCurveTo(fold[2], fold[3], fold[4], fold[5]); context.stroke();
    });
    context.restore();
  }

  function draw() {
    var width = canvas.clientWidth;
    var height = canvas.clientHeight;
    context.clearRect(0, 0, width, height);
    drawGrid(width, height);
    drawBrainShape();
    var focusNode = hoveredNode || selectedNode;
    var active = connectedTo(focusNode);

    edges.forEach(function(edge) {
      var first = screenPosition(lookup[edge[0]]);
      var second = screenPosition(lookup[edge[1]]);
      var highlighted = focusNode && active[edge[0]] && active[edge[1]];
      context.beginPath(); context.moveTo(first.x, first.y); context.lineTo(second.x, second.y);
      context.strokeStyle = highlighted ? 'rgba(125, 211, 252, .78)' : 'rgba(105, 180, 235, .30)';
      context.lineWidth = highlighted ? 1.7 : .85;
      context.stroke();
    });

    nodes.forEach(function(node) {
      var point = screenPosition(node);
      var isActive = !focusNode || active[node.id];
      var isSelected = selectedNode && selectedNode.id === node.id;
      var radius = node.ambient ? Math.max(node.r * view.scale, 1.15) : (node.minor ? Math.max(node.r * view.scale, 3.4) : Math.max(node.r * view.scale, 5.5));
      context.save();
      if ((!node.ambient && !node.minor) || isSelected || hoveredNode === node) {
        context.shadowColor = colors[node.group]; context.shadowBlur = 20;
        context.beginPath(); context.arc(point.x, point.y, radius + 7, 0, Math.PI * 2);
        context.fillStyle = colors[node.group] + '22'; context.fill();
      }
      context.beginPath(); context.arc(point.x, point.y, radius, 0, Math.PI * 2);
      context.fillStyle = colors[node.group]; context.globalAlpha = isActive ? 1 : .48; context.fill();
      context.restore();
    });
    drawLabels(focusNode, active);
  }

  function drawLabels(focusNode, active) {
    var compact = view.scale < .65;
    var occupied = [];
    // Keep the central research themes legible. More labels appear as the reader zooms.
    var priority = ['me', 'resilience', 'neurogenetics', 'cognition', 'ai'];
    var candidates = priority.map(function(id) { return lookup[id]; });
    if (!compact) {
      candidates = candidates.concat(nodes.filter(function(node) {
        return !node.ambient && priority.indexOf(node.id) < 0 && (!node.minor || view.scale > 1.02);
      }));
    }
    if (focusNode) candidates.unshift(focusNode);
    context.save();
    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.lineWidth = 3;
    context.lineJoin = 'round';
    context.strokeStyle = 'rgba(9,17,29,.85)';
    context.fillStyle = '#e5edf5';
    candidates.forEach(function(node) {
      var point = screenPosition(node);
      if (point.x < 0 || point.x > canvas.clientWidth || point.y < 0 || point.y > canvas.clientHeight) return;
      var size = node.id === 'me' ? 14 : (node.minor ? 10 : 12);
      context.font = (node.id === 'me' ? '700 ' : '600 ') + size + 'px Open Sans, sans-serif';
      var half = context.measureText(node.label).width / 2 + 4;
      var x = Math.max(half, Math.min(point.x, canvas.clientWidth - half));
      var y = point.y + Math.max(node.r * view.scale, 5.5) + (node.minor ? 5 : 8);
      if (compact && node.id === 'neurogenetics') x = Math.min(x, canvas.clientWidth / 2 - half - 7);
      if (compact && node.id === 'cognition') x = Math.max(x, canvas.clientWidth / 2 + half + 7);
      if (compact && node.id === 'ai') y = point.y - size - 12;
      if (occupied.some(function(box) {
        return Math.abs(x - box.x) < half + box.half && Math.abs(y - box.y) < Math.max(size, box.size) + 4;
      })) return;
      occupied.push({x: x, y: y, half: half, size: size});
      context.globalAlpha = !focusNode || active[node.id] ? 1 : .58;
      context.strokeText(node.label, x, y);
      context.fillText(node.label, x, y);
    });
    context.restore();
  }

  function positionDetail(anchor) {
    var margin = 14;
    var gap = 18;
    detail.style.right = 'auto';
    detail.style.bottom = 'auto';
    var width = detail.offsetWidth || 340;
    var height = detail.offsetHeight || 190;
    var left = anchor.x + gap;
    var top = anchor.y - height / 2;

    if (left + width > canvas.clientWidth - margin) left = anchor.x - width - gap;
    if (left < margin) left = margin;
    if (top + height > canvas.clientHeight - margin) top = canvas.clientHeight - height - margin;
    if (top < margin) top = margin;

    detail.style.left = Math.round(left) + 'px';
    detail.style.top = Math.round(top) + 'px';
  }

  function showDetail(node, anchor) {
    selectedNode = node;
    detail.querySelector('.map-detail-type').textContent = groupNames[node.group];
    detail.querySelector('h2').textContent = node.label;
    detail.querySelector('h2 + p').textContent = node.description;
    detail.classList.add('is-visible');
    positionDetail(anchor || screenPosition(node));
    draw();
  }

  function closeDetail() {
    if (!detail.classList.contains('is-visible')) return;
    detail.classList.remove('is-visible');
    selectedNode = null;
    draw();
  }

  function eventPoint(event) {
    var rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  canvas.addEventListener('pointerdown', function(event) {
    var point = eventPoint(event);
    pointer.x = point.x; pointer.y = point.y; pointer.down = true; pointer.moved = false;
    draggedNode = nodeAt(point.x, point.y);
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = draggedNode ? 'grabbing' : 'move';
  });

  canvas.addEventListener('pointermove', function(event) {
    var point = eventPoint(event);
    if (pointer.down) {
      var dx = point.x - pointer.x; var dy = point.y - pointer.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) pointer.moved = true;
      if (draggedNode) {
        var worldPoint = worldPosition(point.x, point.y);
        draggedNode.x = worldPoint.x; draggedNode.y = worldPoint.y;
        if (selectedNode === draggedNode && detail.classList.contains('is-visible')) positionDetail(point);
      } else {
        view.x += dx; view.y += dy;
      }
      pointer.x = point.x; pointer.y = point.y; draw();
    } else {
      hoveredNode = nodeAt(point.x, point.y);
      canvas.style.cursor = hoveredNode ? 'pointer' : 'grab';
      draw();
    }
  });

  canvas.addEventListener('pointerup', function(event) {
    var point = eventPoint(event);
    if (!pointer.moved) {
      var node = nodeAt(point.x, point.y);
      if (node) showDetail(node, point);
      else closeDetail();
    }
    pointer.down = false; draggedNode = null; canvas.style.cursor = 'grab';
  });

  canvas.addEventListener('wheel', function(event) {
    event.preventDefault();
    var point = eventPoint(event);
    var before = worldPosition(point.x, point.y);
    var factor = event.deltaY < 0 ? 1.1 : .9;
    view.scale = Math.max(.35, Math.min(2.2, view.scale * factor));
    view.x = point.x - before.x * view.scale; view.y = point.y - before.y * view.scale;
    draw();
  }, { passive: false });

  document.querySelectorAll('[data-map-action]').forEach(function(button) {
    button.addEventListener('click', function() {
      var action = button.getAttribute('data-map-action');
      if (action === 'reset') fitView();
      if (action === 'zoom-in') view.scale = Math.min(2.2, view.scale * 1.18);
      if (action === 'zoom-out') view.scale = Math.max(.35, view.scale / 1.18);
      draw();
    });
  });

  detail.querySelector('.map-detail-close').addEventListener('click', closeDetail);

  document.addEventListener('pointerdown', function(event) {
    if (event.target === canvas || detail.contains(event.target)) return;
    closeDetail();
  });

  window.addEventListener('resize', resize);
  resize();
})();
