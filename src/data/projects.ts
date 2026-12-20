const rows = [
 ['01','Data Engineering','Flight Network Graph Analytics','Modelled airport connectivity as a directed graph, using PageRank, centrality and strongly connected components to explore flight networks.','Python · Spark · GraphFrames'],
 ['02','Data Engineering','Real-Time Stock Market Analytics','Streaming stock prices and trading volumes with windowed analytics, portfolio tracking and risk controls.','Python · Kafka · Spark Structured Streaming'],
 ['03','Data Analysis','Retail Sales Analytics Dashboard','Cleaned retail records, designed a star schema and built interactive sales, profit and product performance reports.','Power BI · DAX · Power Query'],
 ['04','Machine Learning','Rock Leachate Prediction System','Random Forest regression for leachate volume and 15 physicochemical properties. Achieved average R² of 0.71 for volume using grouped cross-validation.','Python · Scikit-learn · Streamlit'],
 ['05','Web Applications','On Payload','Vehicle and financial operations platform with real-time tracking and weather integrations.','Angular · TypeScript · Node.js · PostgreSQL'],
 ['06','Mobile Applications','Jango’s','Cross-platform ordering app with customer accounts, order history, administrative dashboard and push notifications.','React Native · Firebase']
];

import type { Project } from '../types/project';
const details = [
 ['Represented airports and flight connections as a directed graph.','Computed in-degree, out-degree, triangle counts, centrality and PageRank using Spark DataFrames and SQL.','Used strongly connected components, network graphs and heatmaps to study connectivity.'],
 ['Built a streaming analytics system using Python, Kafka and Spark Structured Streaming.','Analyzed price changes, trading volumes and top-performing stocks with SQL and window functions.','Implemented portfolio tracking, visualizations and stop-loss/take-profit controls.'],
 ['Cleaned records with Power Query, handling missing values and correcting types.','Designed a star schema with sales facts and dimension tables.','Created DAX measures, date comparisons and top/bottom product rankings.'],
 ['Trained Random Forest regression models for leachate volume and 15 physicochemical properties.','Performed exploratory analysis, feature engineering, missing-value handling and outlier detection.','Achieved average R² of 0.71 for volume using seven-fold Group K-Fold cross-validation.','Built a Streamlit prediction interface with feature importance visualizations.'],
 ['Built a full-stack vehicle and financial operations application.','Integrated Google Maps and weather APIs for real-time tracking and operational workflows.','Translated client requirements into application features.'],
 ['Developed an Android and iOS ordering app with accounts, order history and delivery addresses.','Built an administrative dashboard for products and order status management.','Integrated Firebase authentication, real-time synchronization and push notifications.']
];
export const projects: Project[] = rows.map(([id,category,title,description,stack],i)=>({id,category,title,description,technologies:stack.split(' · '),details:details[i]}));
