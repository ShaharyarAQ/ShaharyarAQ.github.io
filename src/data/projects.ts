export interface Project {
    id: string;
    category: string;
    title: string;
    description: string;
    technologies: string[];
    details: string[];
    image?: string;
    screenshots?: string[];
}

const imagePath = `${import.meta.env.BASE_URL}images/Projects`;

export const projects: Project[] = [
    {
        id: '01',
        category: 'Data Engineering',
        title: 'Flight Network Graph Analytics System',
        description: 'Graph analytics of 306 airports and 27,815 flights using Apache Spark and GraphFrames to identify influential airports, connectivity patterns and flight network structures.',
        technologies: [
            'Python',
            'PySpark',
            'GraphFrames',
            'Matplotlib'
        ],
        details: [
            'Processed historical flight records from 2016, removing cancelled flights and redundant attributes before generating a reproducible 0.5% random sample covering all twelve months.',
            'Constructed a directed graph using GraphFrames, representing 306 airports as vertices and 27,815 flights as directed edges.',
            'Implemented in-degree, out-degree, total degree and directed triangle counting using Spark DataFrame operations, joins and aggregations.',
            'Applied intermediate DataFrame caching to improve the performance of computationally expensive graph operations.',
            'Implemented degree centrality to evaluate airport connectivity and identify major transportation hubs.',
            'Developed a manual iterative PageRank algorithm using Spark DataFrame operations, with a damping factor of 0.85 to measure airport influence across the network.',
            'Applied strongly connected component analysis to identify a dominant group of 288 mutually reachable airports, representing approximately 94% of the sampled network.',
            'Identified Atlanta (ATL) as the most influential airport based on PageRank, accounting for both direct connections and the importance of neighbouring airports.',
            'Validated manually implemented degree, centrality and PageRank calculations against GraphFrames built-in algorithms, obtaining identical degree and centrality values and consistent PageRank rankings.',
            'Created network graphs, ranked bar charts and flight connectivity heatmaps to visualise airport influence, traffic volumes and network structures.'
        ],
        screenshots: [
            `${imagePath}/Flight/1.png`,
            `${imagePath}/Flight/2.png`,
            `${imagePath}/Flight/3.png`,
            `${imagePath}/Flight/4.png`,
        ]
    },
    {
        id: '02',
        category: 'Data Engineering',
        title: 'Real-Time Stock Market Streaming Pipeline',
        description: 'Real-time financial data processing pipeline using Apache Kafka and Spark Structured Streaming for stock market analytics, trading activity analysis, risk monitoring and portfolio tracking.',
        technologies: [
            'Python',
            'PySpark',
            'Apache Kafka',
            'Spark SQL',
            'Spark Structured Streaming',
            'Pandas',
            'NumPy',
            'Matplotlib'
        ],
        details: [
            'Developed a real-time data processing pipeline using Apache Kafka and Spark Structured Streaming, replaying historical stock market records to simulate a continuous financial data stream.',
            'Extended the Kafka producer and defined a structured schema to process stock symbols, prices, trading volumes and timestamps.',
            'Implemented six streaming analytics tasks covering price variance, hourly and daily price gains, trading frequency, trading volume, risk monitoring and portfolio valuation.',
            'Applied tumbling windows and event-time watermarking to support time-based aggregations and account for late-arriving data.',
            'Configured 60-minute windows for hourly analysis and 10-minute windows to simulate daily trading periods, with corresponding watermark durations of five minutes and one minute.',
            'Used Spark DataFrame transformations, aggregations and Spark SQL to calculate financial metrics, rank stock performance and identify the most actively traded stocks.',
            'Configured in-memory streaming sinks using complete and append output modes, enabling SQL-based analysis of continuously processed data.',
            'Implemented stream-static joins to combine incoming stock prices with reference purchase prices extracted from historical data.',
            'Developed a rule-based risk monitoring system for three stocks, generating stop-loss, take-profit and hold signals using thresholds of -5% and +10%.',
            'Created a simulated investment portfolio containing five stocks with fixed share allocations, tracking the evolution of individual holdings as new price events arrived.',
            'Generated analytical visualisations using Pandas, Matplotlib and Seaborn to communicate stock volatility, trading volumes, risk signals and portfolio value changes.'
        ],
        screenshots: [
            `${imagePath}/Stock/1.png`,
            `${imagePath}/Stock/2.png`,
            `${imagePath}/Stock/3.png`,
            `${imagePath}/Stock/4.png`,
            `${imagePath}/Stock/5.png`
        ]
    },
    {
        id: '03',
        category: 'Data Engineering',
        title: 'Analyzing New York City Taxi Data',
        description: 'Batch processing and geospatial analysis of approximately 100,000 New York City taxi trips using Apache Spark, focusing on data enrichment, taxi utilisation and travel patterns across five boroughs.',
        technologies: [
            'Python',
            'PySpark'
        ],
        details: [
            'Configured a Docker-based Apache Spark environment for batch processing and analysis of 99,999 New York City taxi trip records.',
            'Implemented data ingestion and preprocessing using Spark DataFrames, including schema inference, column standardisation and timestamp conversion.',
            'Calculated trip durations in milliseconds and implemented data quality checks to exclude negative durations and trips exceeding four hours.',
            'Processed GeoJSON boundary data for all five New York City boroughs and converted geographical boundaries into Shapely geometry objects.',
            'Developed a custom Spark User-Defined Function (UDF) using point-in-polygon operations to map pickup and drop-off coordinates to their corresponding boroughs.',
            'Applied broadcast variables, DataFrame caching, polygon sorting and coordinate filtering to reduce unnecessary computation during geospatial processing.',
            'Enriched taxi trip records with pickup and drop-off borough information, retaining 97,507 valid trips after filtering unmatched geographical locations.',
            'Used Spark window functions, including lag() and lead(), alongside repartitioning by taxi identifier to analyse consecutive trips and calculate idle times.',
            'Calculated taxi utilisation metrics based on occupied and idle durations, applying a four-hour threshold to distinguish gaps between working sessions.',
            'Analysed average waiting times between consecutive fares across all five boroughs, identifying Manhattan as having the shortest average waiting time of approximately 17 minutes.',
            'Identified 86,074 intra-borough trips and 11,433 inter-borough trips, representing approximately 88% and 12% of the enriched dataset respectively.'
        ],
        screenshots: []
    },
    {
        id: '04',
        category: 'Data Analysis',
        title: 'Retail Sales BI Dashboard',
        description: 'Interactive business intelligence dashboard built with Power BI, Power Query and DAX to analyse retail sales, profitability, product performance, discount strategies and historical sales trends.',
        technologies: [
            'Power BI',
            'DAX',
            'Power Query'
        ],
        details: [
            'Performed data profiling and exploratory analysis to identify missing values, inconsistent data types and redundant attributes within the retail sales dataset.',
            'Implemented data cleaning and transformation workflows using Power Query, including data type conversions, table joins, missing-value handling and removal of unnecessary columns.',
            'Designed a dimensional data model using a star schema, consisting of a central sales fact table and dimension tables for products, customers and promotions.',
            'Established one-to-many relationships between fact and dimension tables to support consistent filtering and aggregation across reports.',
            'Developed DAX calculations and aggregations to analyse net sales, profitability, units sold, average discounts and order volumes.',
            'Designed three interactive Power BI report pages covering product performance, overall business metrics and comparative sales analysis.',
            'Implemented top and bottom five product rankings based on net sales, profit and quantities sold to identify high-performing and underperforming products.',
            'Analysed historical sales trends across daily, monthly, quarterly and annual time periods using date hierarchies and time-series visualisations.',
            'Visualised the relationship between sales and profitability using scatter plots to support comparative financial analysis.',
            'Analysed average discounts across different promotional categories to provide insights into retail discount strategies.',
            'Created two date tables and independent date slicers to enable dynamic sales comparisons between two user-selected time periods.',
            'Developed interactive reports using bar charts, line charts, scatter plots, KPI cards, clustered column charts and date slicers.'
        ],
        screenshots: [
            `${imagePath}/Retail/1.png`,
            `${imagePath}/Retail/2.png`,
            `${imagePath}/Retail/3.png`,
            `${imagePath}/Retail/4.png`
        ]
    },
    {
        id: '05',
        category: 'Machine Learning',
        title: 'Rock Leachate Prediction System',
        description: 'End-to-end machine learning system using Random Forest regression to predict leachate volume and 15 physicochemical properties under varying environmental conditions, with an interactive Streamlit application for predictions and model explainability.',
        technologies: [
            'Python',
            'Pandas',
            'NumPy',
            'Matplotlib',
            'Scikit-learn',
            'Streamlit'
        ],
        details: [
            'Analysed experimental data from seven rock samples subjected to sequential environmental events involving rainfall, snowfall, acidity and temperature variations.',
            'Performed exploratory data analysis, schema inspection, cardinality analysis, missing-value detection and statistical visualisation to understand relationships between rock properties and leachate characteristics.',
            'Implemented data preprocessing techniques including numeric type conversion, binary encoding, duplicate experiment aggregation and outlier detection.',
            'Applied domain-specific missing-value handling to distinguish insufficient leachate measurements from valid zero-valued chemical observations.',
            'Engineered cumulative water and acid exposure features to capture the historical effects of sequential environmental events on rock samples.',
            'Performed correlation-based feature selection to eliminate redundant mineralogical and chemical attributes and reduce multicollinearity.',
            'Experimented with median imputation and polynomial interpolation, retaining the original missing-value representation after observing better model performance.',
            'Developed a Random Forest regression model to predict leachate volume from intrinsic rock properties and environmental conditions.',
            'Implemented seven-fold Group K-Fold cross-validation using a Leave-One-Rock-Out strategy to evaluate model generalisation on unseen rock samples and prevent cross-sample data leakage.',
            'Achieved an average R² of 0.71 and a mean absolute error of 9.3 for leachate volume prediction, with individual fold R² scores reaching 0.97.',
            'Developed a Multi-Output Random Forest regression model to predict 15 physicochemical properties, including chemical concentrations, pH and electrical conductivity.',
            'Evaluated the multi-output model using an 80/20 train-test split on 290 valid chemical observations, achieving training and testing R² scores of 0.88 and 0.74 respectively, while identifying limitations in the validation strategy.',
            'Exported trained models and their expected input features using Joblib, enabling predictions without retraining.',
            'Implemented a model explainability component using feature importance visualisations and plain-language explanations for non-technical users.',
            'Developed and deployed an interactive Streamlit application integrating trained models, user-defined input parameters, predictions and model explainability.'
        ],
        screenshots: [
            `${imagePath}/Rock/1.png`,
            `${imagePath}/Rock/2.png`,
            `${imagePath}/Rock/3.png`
        ]
    },
    {
        id: '06',
        category: 'Web Applications',
        title: 'On Payload',
        description: 'Full-stack Transportation Management System (TMS) developed to centralise logistics operations, fleet management, shipment tracking, financial management, invoicing and business analytics, with integrated mapping and weather services.',
        technologies: [
            'Angular',
            'TypeScript',
            'Node.js',
            'PostgreSQL',
            'Google Maps API',
            'Weather API'
        ],
        details: [
            'Designed and developed a full-stack Transportation Management System tailored to the operational and financial requirements of a transportation business.',
            'Developed a centralised analytics dashboard displaying gross income, expenses, net profit, financial trends and operational performance indicators.',
            'Implemented load management functionality for managing shipments, client information, vehicle assignments and delivery statuses.',
            'Developed fleet management functionality for maintaining vehicle records and monitoring fleet operations.',
            'Integrated Google Maps API to support real-time vehicle tracking and geographical visualisation of transportation operations.',
            'Integrated weather APIs to provide weather information for transportation and operational planning.',
            'Developed financial management modules for recording and monitoring income, expenses and profitability.',
            'Implemented invoice management functionality to support client billing and transportation-related financial operations.',
            'Developed team management functionality for maintaining personnel records and managing operational assignments.',
            'Designed reporting interfaces to provide insights into financial performance, shipment activities and fleet operations.',
            'Translated client-specific business requirements into interconnected application modules, centralising transportation and financial operations within a unified platform.'
        ],
        screenshots: [
            `${imagePath}/Onpayload/1.png`,
            `${imagePath}/Onpayload/2.png`,
            `${imagePath}/Onpayload/3.png`,
            `${imagePath}/Onpayload/4.png`,
            `${imagePath}/Onpayload/5.png`
        ]
    },
    {
        id: '07',
        category: 'Mobile Applications',
        title: 'Jango’s',
        description: 'Cross-platform food ordering application for Android and iOS, featuring customer accounts, product browsing, customisable orders, saved delivery addresses, order history, push notifications and a dedicated administrative dashboard.',
        technologies: [
            'React Native',
            'JavaScript',
            'Firebase'
        ],
        details: [
            'Designed and developed a cross-platform mobile ordering application for Android and iOS using React Native.',
            'Implemented customer registration and authentication using Firebase, enabling personalised accounts and access to previous orders.',
            'Developed a product catalogue organised into categories, allowing customers to browse available menu items.',
            'Implemented order customisation functionality, enabling customers to select products and additional add-ons according to their preferences.',
            'Developed an order placement workflow covering product selection, order customisation and delivery information.',
            'Implemented delivery address management, allowing customers to save and reuse addresses for future orders.',
            'Developed an order history section enabling registered customers to access their previous orders.',
            'Built a dedicated administrative dashboard for managing incoming customer orders and monitoring order statuses.',
            'Implemented order management functionality to distinguish between pending and completed orders.',
            'Developed menu management functionality allowing administrators to add, update and remove products, categories and available add-ons.',
            'Integrated Firebase for persistent data storage and real-time synchronisation between the customer application and administrative dashboard.',
            'Implemented push notifications to support order-related communication.',
            'Designed consistent mobile interfaces for customer accounts, product browsing, order placement and administrative operations.'
        ],
        screenshots: [
            `${imagePath}/Jango's/Customer - 1.png`,
            `${imagePath}/Jango's/Customer - 2.png`,
            `${imagePath}/Jango's/Customer - 3.png`,
            `${imagePath}/Jango's/Customer - 4.png`,
            `${imagePath}/Jango's/Customer - 5.png`,
            `${imagePath}/Jango's/1.png`,
            `${imagePath}/Jango's/2.png`,
            `${imagePath}/Jango's/3.png`,
        ]
    },
    {
        id: '08',
        category: 'Web Applications',
        title: 'Clearspace',
        description: 'Customer and business operations management platform developed for a glass company, integrating order processing, customer management, inventory tracking, invoice preparation and business analytics within a centralised web application.',
        technologies: [
            'Angular',
            'TypeScript',
            'Node.js',
            'Express.js',
            'MongoDB'
        ],
        details: [
            'Designed and developed a business management web application tailored to the operational requirements of a glass company.',
            'Developed a centralised dashboard providing visual insights into daily sales, order volumes and item-related business metrics.',
            'Implemented an order management module enabling users to create and manage customer orders, reference numbers, contact information, delivery addresses and additional order instructions.',
            'Developed a customer management module for maintaining customer records and associated business information.',
            'Implemented invoice preparation functionality to support customer billing and order-related financial operations.',
            'Developed an inventory management module for maintaining product and material records, monitoring available quantities and managing stock information.',
            'Integrated supplier management functionality to support material procurement and supply ordering workflows.',
            'Developed employee management functionality for maintaining internal workforce records.',
            'Designed data management interfaces with searchable tables and functionality for adding, editing and deleting records.',
            'Created business analytics visualisations using line charts and bar charts to present sales trends and operational metrics.',
            'Designed a modular application interface with consistent navigation, reusable components and dedicated sections for different business operations.',
            'Translated client-specific business requirements into practical digital workflows, centralising customer, order and inventory management within a single platform.'
        ],
        screenshots: [
            `${imagePath}/Clearspace/1.png`,
            `${imagePath}/Clearspace/2.png`,
            `${imagePath}/Clearspace/3.png`
        ]
    },
    {
        id: '09',
        category: 'Web Applications',
        title: 'FlowArt',
        description: 'Full-stack diagramming and workflow design application developed as a final-year project during my Bachelor’s in Computer Science, enabling users to create, edit, save and export diagrams through an interactive drag-and-drop environment.',
        technologies: [
            'Angular',
            'TypeScript',
            'JavaScript',
            'Node.js',
            'Express.js',
            'MongoDB'
        ],
        details: [
            'Developed FlowArt as a collaborative final-year project for the Bachelor of Science in Computer Science.',
            'Designed and developed a full-stack single-page web application using the MEAN stack, integrating Angular, Node.js, Express and MongoDB.',
            'Implemented an interactive diagramming environment supporting the creation of flowcharts, activity diagrams and use case diagrams within a unified platform.',
            'Integrated the BPMN.io library to provide an interactive drawing board with drag-and-drop functionality, configurable diagram elements and connections.',
            'Developed reusable Angular components using TypeScript, Angular Material and Bootstrap to maintain a consistent and user-friendly interface.',
            'Implemented user registration, authentication, credential validation and password-protected accounts.',
            'Developed server-side functionality using Node.js and Express to handle authentication, diagram management and administrative operations.',
            'Integrated MongoDB with Mongoose to manage persistent storage of user accounts and saved diagrams.',
            'Implemented complete CRUD functionality, enabling users to create, retrieve, update and delete their saved designs.',
            'Developed diagram import and export functionality, allowing users to download designs in JSON and SVG formats and import existing JSON designs for further editing.',
            'Created a personalised user dashboard for managing previously saved diagrams and accessing the interactive drawing board.',
            'Developed a separate administrative dashboard with user account creation, deletion and management capabilities.',
            'Implemented a contact and feedback module allowing users to submit messages and queries to administrators.',
            'Followed Agile Scrum methodology throughout the software development lifecycle, covering requirements analysis, system design, incremental development, integration and testing.',
            'Produced comprehensive technical documentation, including functional and non-functional requirements, UML use case diagrams, sequence diagrams, class diagrams and test cases.',
            'Validated core application functionality through eight documented functional test cases covering authentication, diagram management and administrative operations.'
        ],
        screenshots: [
            `${imagePath}/Flowart/1.png`,
            `${imagePath}/Flowart/2.png`,
            `${imagePath}/Flowart/3.png`,
            `${imagePath}/Flowart/4.png`,
            `${imagePath}/Flowart/5.png`
        ]
    }
];