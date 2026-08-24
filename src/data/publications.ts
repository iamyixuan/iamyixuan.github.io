export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
};

export const publications: Publication[] = [
  ["Grain-level micromechanical modeling and assessment of fatigue-critical pores using graph neural networks", "L Loiodice, KS Stopka, Y Sun, G Lin, MD Sangid", "npj Computational Materials", 2026],
  ["Innovating Saltwater Intrusion Monitoring: Deep Learning-Driven Sensor Fusion for Soil Salinity and Moisture Measurement", "KJI Egbe, GR Venegas, Y Sun, M Ghayoomi, F Han", "Geodata and AI, 100108", 2026],
  ["Disentangled Compositional Diffusion for Controllable Scientific Data Generation", "N Madhuj, MH Parikh, A Samaddar, Y Sun, S Madireddy, JX Wang", "", 2026],
  ["Chance-constrained flow matching for high-fidelity constraint-aware generation", "J Liang, Y Sun, A Samaddar, S Madireddy, F Fioretto", "arXiv preprint arXiv:2509.25157", 2025],
  ["Efficient flow matching using latent variables", "A Samaddar, Y Sun, V Nilsson, S Madireddy", "arXiv preprint arXiv:2505.04486", 2025],
  ["Spatiotemporal forecasting of the edge localized modes in tokamak plasmas using neural networks", "A Samaddar, Q Gong, S Madireddy, C Hansen, S Joung, DR Smith, Y Sun, ...", "Machine Learning: Science and Technology 6 (3), 035041", 2025],
  ["Matrix-free Neural Preconditioner for the Dirac Operator in Lattice Gauge Theory", "Y Sun, S Eswar, Y Lin, W Detmold, P Shanahan, X Li, Y Liu, ...", "arXiv preprint arXiv:2509.10378", 2025],
  ["Ensembles of Neural Surrogates for Parametric Sensitivity in Ocean Modeling", "Y Sun, R Egele, SHK Narayanan, L Van Roekel, C Gonzales, S Brus, ...", "arXiv preprint arXiv:2508.16489", 2025],
  ["Generalizable Implicit Neural Representations via Parameterized Latent Dynamics for Baroclinic Ocean Forecasting", "G Zhao, X Luo, S Lee, Y Ren, S Yoo, L Van Roekel, B Nadiga, ...", "arXiv preprint arXiv:2503.21588", 2025],
  ["Predicting mechanical properties from microstructure images in fiber-reinforced polymers using convolutional neural networks", "Y Sun, I Hanhan, MD Sangid, G Lin", "Journal of Composites Science 8 (10), 387", 2024],
  ["A safe reinforcement learning algorithm for supervisory control of power plants", "Y Sun, S Khairy, RB Vilim, R Hu, AJ Dave", "Knowledge-Based Systems 301, 112312", 2024],
  ["Streamlining ocean dynamics modeling with fourier neural operators: A multiobjective hyperparameter and architecture optimization approach", "Y Sun, O Sowunmi, R Egele, SHK Narayanan, L Van Roekel, ...", "Mathematics 12 (10), 1483", 2024],
  ["Parametric sensitivities of a wind-driven baroclinic ocean using neural surrogates", "Y Sun, E Cucuzzella, S Brus, SHK Narayanan, B Nadiga, L Van Roekel, ...", "Proceedings of the Platform for Advanced Scientific Computing Conference, 1-10", 2024],
  ["Advancing Seawater Intrusion Monitoring through Sensor Fusion and Deep Learning", "KJ Egbe, GR Venegas, Y Sun, M Ghayoomi, F Han", "Geotechnical Frontiers 2025, 337-345", 2024],
  ["AI-Based Adjoints to Diagnose the Sensitivity of Ocean Models", "SHK Narayanan, Y Sun, E Cucuzzella, SR Brus, BT Nadiga, ...", "American Geophysical Union, Ocean Sciences Meeting, DO24A-2506", 2024],
  ["Fast and accurate machine learning prediction of phonon scattering rates and lattice thermal conductivity", "Z Guo, P Roy Chowdhury, Z Han, Y Sun, D Feng, G Lin, X Ruan", "npj Computational Materials 9 (1), 95", 2023],
  ["Deepgraphonet: A deep graph operator network to learn and zero-shot transfer the dynamic response of networked systems", "Y Sun, C Moya, G Lin, M Yue", "IEEE Systems Journal 17 (3), 4360-4370", 2023],
  ["Artificial intelligence guided thermoelectric materials design and discovery", "G Han, Y Sun, Y Feng, G Lin, N Lu", "Advanced Electronic Materials 9 (8), 2300042", 2023],
  ["Is one epoch all you need for multi-fidelity hyperparameter optimization?", "R Egele, I Guyon, Y Sun, P Balaprakash", "arXiv preprint arXiv:2307.15422", 2023],
  ["Parallel multi-objective hyperparameter optimization with uniform normalization and bounded objectives", "R Egele, T Chang, Y Sun, V Vishwanath, P Balaprakash", "arXiv preprint arXiv:2309.14936", 2023],
  ["Surrogate Neural Networks to Estimate Parametric Sensitivity of Ocean Models", "Y Sun, E Cucuzzella, S Brus, SHK Narayanan, B Nadiga, L Van Roekel, ...", "NeurIPS 2023 Workshop on Tackling Climate Change with Machine Learning", 2023],
  ["Introduction to Reinforcement Learning", "Y Sun, K Raghavan, P Balaprakash", "Methods and Applications of Autonomous Experimentation, 152-174", 2023],
  ["A data-centric weak supervised learning for highway traffic incident detection", "Y Sun, T Mallick, P Balaprakash, J Macfarlane", "Accident Analysis & Prevention 176, 106779", 2022],
  ["Vapor-liquid equilibrium estimation of n-alkane/nitrogen mixtures using neural networks", "S Chakraborty, Y Sun, G Lin, L Qiao", "Journal of Computational and Applied Mathematics 408, 114059", 2022],
  ["Artificial intelligence inferred microstructural properties from voltage-capacity curves", "Y Sun, S Mitra Ayalasomayajula, A Deva, G Lin, RE García", "Scientific Reports 12 (1), 13421", 2022],
  ["Machine learning regression guided thermoelectric materials discovery-a review", "G Han, Y Sun, Y Feng, G Lin, N Lu", "ES Materials and Manufacturing 14 (18), 20-35", 2021],
  ["Effective risk prediction of tailings ponds using machine learning", "J Yang, Y Sun, Q Li, Y Sun", "2020 3rd International Conference on Advanced Electronic Materials", 2020],
  ["A Wavelet-CNN-LSTM Model for Tailings Pond Risk Prediction", "J Yang, Q Li, Y Sun", "arXiv preprint arXiv:2010.00518", 2020],
  ["Infrared thermal imaging-based crack detection using deep learning", "J Yang, W Wang, G Lin, Q Li, Y Sun, Y Sun", "IEEE Access 7, 182060-182077", 2019],
  ["Probabilistic state estimation approach for AC/MTDC distribution system using deep belief network with non-Gaussian uncertainties", "Y Huang, Q Xu, C Hu, Y Sun, G Lin", "IEEE Sensors Journal 19 (20), 9422-9430", 2019],
  ["Local feature sufficiency exploration for predicting security-constrained generation dispatch in multi-area power systems", "Y Sun, X Fan, Q Huang, X Li, R Huang, T Yin, G Lin", "2018 17th IEEE International Conference on Machine Learning and Applications", 2018],
  ["Deep neural network regression and sobol sensitivity analysis for daily solar energy prediction given weather data", "Y Sun", "Purdue University", 2018]
].map(([title, authors, venue, year]) => ({ title, authors, venue, year }));

export function groupPublicationsByYear(entries: Publication[]): Map<number, Publication[]> {
  return entries.reduce((groups, entry) => {
    const current = groups.get(entry.year) ?? [];
    current.push(entry);
    groups.set(entry.year, current);
    return groups;
  }, new Map<number, Publication[]>());
}
