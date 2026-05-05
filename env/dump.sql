/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.8.3-MariaDB, for debian-linux-gnu (aarch64)
--
-- Host: db    Database: project
-- ------------------------------------------------------
-- Server version	8.4.4

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Dumping data for table `contact`
--

LOCK TABLES `contact` WRITE;
/*!40000 ALTER TABLE `contact` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `contact` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `container`
--

LOCK TABLES `container` WRITE;
/*!40000 ALTER TABLE `container` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `container` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `container_image_size`
--

LOCK TABLES `container_image_size` WRITE;
/*!40000 ALTER TABLE `container_image_size` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `container_image_size` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `data_item`
--

LOCK TABLES `data_item` WRITE;
/*!40000 ALTER TABLE `data_item` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `data_item` (`id`, `data_item_id`, `section_id`, `container_id`, `label`, `heading`, `body`, `image`, `image_width`, `image_height`, `video`, `audio`, `user_id`, `position`, `hidden`, `meta`, `stamp`) VALUES (616,NULL,6,NULL,'Heading','Jeff McFerrin - Business Analyst',NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-04-22 23:30:45'),
(617,NULL,6,NULL,'Contact',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,2,'0',NULL,'2025-04-22 23:30:45'),
(618,617,NULL,NULL,'Location',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(619,618,NULL,NULL,'Heading','San Francisco Bay Area, CA | Open to Remote or Relocation',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(620,617,NULL,NULL,'Tel',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(621,620,NULL,NULL,'Heading','+1 (415) 555-1234',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(622,617,NULL,NULL,'email',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(623,622,NULL,NULL,'Heading',' jeff.mcferrin@gmail.com',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(624,617,NULL,NULL,'Web',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(625,624,NULL,NULL,'Heading',' www.jeffmcferrin.com',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(626,NULL,6,NULL,'Personal Statement',NULL,'<p>Dynamic Business Analyst with 12+ years of experience translating complex business problems into data-driven solutions. Proven track record of optimizing workflows, enhancing analytics capabilities, and driving efficiencies in high-growth tech companies, including PixelTech Solutions, CloudStream Innovations, and QuantumData Labs. Adept at bridging the gap between business and tech teams, leveraging SQL, data visualization tools, and strategic insights to improve decision-making. Passionate about solving challenges in fast-paced industries, from self-driving technology to e-commerce.</p>',NULL,NULL,NULL,NULL,NULL,1,3,'0',NULL,'2025-04-22 23:30:45'),
(627,NULL,6,NULL,'Technical Skills',NULL,'<table border=\"1\" cellpadding=\"10\" cellspacing=\"0\" style=\"border-collapse: collapse; width: 100%; text-align: left;\">\n  <thead>\n    <tr>\n      <th style=\"background-color: #f2f2f2; font-weight: bold;\">Data Analytics & Visualization</th>\n      <th style=\"background-color: #f2f2f2; font-weight: bold;\">Business Analysis Tools</th>\n      <th style=\"background-color: #f2f2f2; font-weight: bold;\">Project Management</th>\n      <th style=\"background-color: #f2f2f2; font-weight: bold;\">Programming & Scripting</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>SQL</td>\n      <td>JIRA</td>\n      <td>Agile</td>\n      <td>Python</td>\n    </tr>\n    <tr>\n      <td>Tableau</td>\n      <td>Confluence</td>\n      <td>Scrum</td>\n      <td>R</td>\n    </tr>\n    <tr>\n      <td>Power BI</td>\n      <td>MS Visio</td>\n      <td>Waterfall</td>\n      <td>VBA (Excel Macros)</td>\n    </tr>\n    <tr>\n      <td>Excel (Advanced)</td>\n      <td>Balsamiq</td>\n      <td>Kanban</td>\n      <td>SQL (Advanced Queries)</td>\n    </tr>\n    <tr>\n      <td>Google Data Studio</td>\n      <td>Lucidchart</td>\n      <td>MS Project</td>\n      <td>JavaScript (for Data Manipulation)</td>\n    </tr>\n    <tr>\n      <td>Looker</td>\n      <td>Axure RP</td>\n      <td>Trello</td>\n      <td>HTML/CSS</td>\n    </tr>\n    <tr>\n      <td>Google Analytics</td>\n      <td>Microsoft PowerApps</td>\n      <td>Basecamp</td>\n      <td>VHDL (Data Modeling)</td>\n    </tr>\n    <tr>\n      <td>QlikView</td>\n      <td>Salesforce</td>\n      <td>Asana</td>\n      <td>Varnish (Web Optimization)</td>\n    </tr>\n    <tr>\n      <td>SPSS</td>\n      <td>ServiceNow</td>\n      <td>Smartsheet</td>\n      <td>MATLAB</td>\n    </tr>\n    <tr>\n      <td>Python (Pandas, NumPy)</td>\n      <td>Jama Connect</td>\n      <td>Wrike</td>\n      <td>Scala</td>\n    </tr>\n  </tbody>\n</table>',NULL,NULL,NULL,NULL,NULL,1,4,'0',NULL,'2025-04-22 23:30:45'),
(628,NULL,6,NULL,'Certifications',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,5,'0',NULL,'2025-04-22 23:30:45'),
(629,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(630,629,NULL,NULL,'Title','Certified Business Analysis Professional (CBAP) ',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(631,629,NULL,NULL,'Date','03/2018',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(632,629,NULL,NULL,'Body','International Institute of Business Analysis (IIBA)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:31:57'),
(633,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:09:11'),
(634,633,NULL,NULL,'Title','Project Management Professional (PMP) ',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:09:11'),
(635,633,NULL,NULL,'Date','06/2017',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:09:11'),
(636,633,NULL,NULL,'Body','Project Management Institute (PMI) ',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:32:39'),
(637,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:09:54'),
(638,637,NULL,NULL,'Title','Certified ScrumMaster (CSM) ',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:09:54'),
(639,637,NULL,NULL,'Date','09/2019',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:09:54'),
(640,637,NULL,NULL,'Body',' Scrum Alliance',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:33:05'),
(641,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:43'),
(642,641,NULL,NULL,'Title','Six Sigma Green Belt',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:43'),
(643,641,NULL,NULL,'Date','01/2016',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:43'),
(644,641,NULL,NULL,'Body','American Society for Quality (ASQ)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:33:28'),
(645,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:48'),
(646,645,NULL,NULL,'Title','Certified Data Analyst',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:48'),
(647,645,NULL,NULL,'Date','11/2020',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:48'),
(648,645,NULL,NULL,'Body','Data Science Council of America (DASCA)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:34:27'),
(649,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:52'),
(650,649,NULL,NULL,'Title','Microsoft Certified: Data Analyst Associate',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:52'),
(651,649,NULL,NULL,'Date','05/2018',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:52'),
(652,649,NULL,NULL,'Body','Microsoft',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:34:54'),
(653,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:56'),
(654,653,NULL,NULL,'Title','Tableau Desktop Specialist ',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:56'),
(655,653,NULL,NULL,'Date','05/2018',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:10:56'),
(656,653,NULL,NULL,'Body','Tableau',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:35:17'),
(657,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:01'),
(658,657,NULL,NULL,'Title','Certified Analytics Professional (CAP)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:01'),
(659,657,NULL,NULL,'Date','08/2019',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:01'),
(660,657,NULL,NULL,'Body','INFORMS',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:35:42'),
(661,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:05'),
(662,661,NULL,NULL,'Title','Salesforce Certified Administrator ',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:05'),
(663,661,NULL,NULL,'Date','12/2017',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:05'),
(664,661,NULL,NULL,'Body','Salesforce',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:36:03'),
(665,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:55'),
(666,665,NULL,NULL,'Title','Google Analytics Individual Qualification (IQ)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:55'),
(667,665,NULL,NULL,'Date','10/2020',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:55'),
(668,665,NULL,NULL,'Body','Google',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:36:30'),
(669,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:59'),
(670,669,NULL,NULL,'Title','Certified Information Systems Auditor (CISA)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:59'),
(671,669,NULL,NULL,'Date','04/2022',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:11:59'),
(672,669,NULL,NULL,'Body','ISACA',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:36:57'),
(673,628,NULL,NULL,'Certification',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:12:02'),
(674,673,NULL,NULL,'Title','AWS Certified Cloud Practitioner',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:12:02'),
(675,673,NULL,NULL,'Date','07/2021',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:12:02'),
(676,673,NULL,NULL,'Body','Amazon Web Services (AWS)',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-02-25 11:37:17'),
(677,NULL,6,NULL,'Professional Experience',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,7,'0',NULL,'2025-03-03 20:49:36'),
(678,677,NULL,NULL,'PixelTech Solutions',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-03-03 20:50:43'),
(679,678,NULL,NULL,'Type','Permanent',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(680,678,NULL,NULL,'Date','01/2020 - 12/2023',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(681,678,NULL,NULL,'Title','Senior Business Analyst',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(682,678,NULL,NULL,'Blurb',NULL,'<p>Led business intelligence initiatives, optimized workflows, and improved data-driven decision-making. Worked closely with stakeholders to define business requirements and implement scalable solutions.</p>',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(683,678,NULL,NULL,'Points',NULL,'* Spearheaded a business process automation project, reducing manual workload by 30%.\n* Implemented advanced Tableau dashboards, improving real-time reporting accuracy by 40%.\n* Led an Agile transformation, increasing sprint efficiency by 25%.\n',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(684,677,NULL,NULL,'CloudStream Innovations',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-03-03 20:50:43'),
(685,684,NULL,NULL,'Type','Contract',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(686,684,NULL,NULL,'Date','07/2018 - 12/2019',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(687,684,NULL,NULL,'Title','Business Intelligence Consultant',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(688,684,NULL,NULL,'Blurb',NULL,'<p>Designed and implemented data strategies for high-growth startups, improving analytical capabilities and reporting structures.</p>',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(689,684,NULL,NULL,'Points',NULL,'* Developed SQL-driven reports that enhanced data accuracy for executive decision-making.\n* Optimized ETL processes, reducing data pipeline lag by 50%.\n* Provided strategic guidance on KPI standardization, ensuring cross-team alignment.',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(690,677,NULL,NULL,'QuantumData Labs',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-03-03 20:50:43'),
(691,690,NULL,NULL,'Type','Permanent',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(692,690,NULL,NULL,'Date','07/2018 - 12/2019',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(693,690,NULL,NULL,'Title','Lead Business Analyst',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(694,690,NULL,NULL,'Blurb',NULL,'<p>Oversaw cross-functional projects in machine learning and predictive analytics, translating complex data insights into actionable business strategies.</p>',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(695,690,NULL,NULL,'Points',NULL,'* Built an AI-powered customer segmentation model, improving targeted marketing efficiency by 35%.\n* Established data governance protocols, increasing compliance by 20%.\n* Led a system migration to AWS, reducing cloud costs by 18%.',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(696,677,NULL,NULL,'NextGen Mobility',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-03-03 20:50:43'),
(697,696,NULL,NULL,'Type','Contract',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(698,696,NULL,NULL,'Date','09/2014 - 02/2016',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(699,696,NULL,NULL,'Title','Process Optimization Specialist',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(700,696,NULL,NULL,'Blurb',NULL,'<p>Focused on streamlining operational workflows for a self-driving car startup, ensuring compliance with emerging regulatory frameworks.</p>',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(701,696,NULL,NULL,'Points',NULL,'* Created an automated testing framework, reducing software validation time by 40%.\n* Developed business process maps that improved regulatory approval speed by 15%.\n* Conducted competitive benchmarking, influencing product roadmap decisions.',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(702,677,NULL,NULL,'SiliconEdge Financials ',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-03-03 20:50:43'),
(703,702,NULL,NULL,'Type','Permanent',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(704,702,NULL,NULL,'Date','01/2013 - 08/2014',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(705,702,NULL,NULL,'Title','Business Analyst',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(706,702,NULL,NULL,'Blurb',NULL,'<p>Led financial data analysis projects, improving forecasting accuracy and risk assessment models.</p>',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(707,702,NULL,NULL,'Points',NULL,'* Developed risk analysis dashboards, reducing fraud incidents by 22%.\n* Integrated a new data warehousing solution, reducing reporting delays by 40%.\n* Led cross-functional workshops to align finance and tech teams.',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-03-03 20:50:43'),
(708,NULL,6,NULL,'Education',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,8,'0',NULL,'2025-04-22 23:30:45'),
(709,708,NULL,NULL,'Stanford University',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,1,'0',NULL,'2025-04-22 23:30:45'),
(710,709,NULL,NULL,'Title','Master of Business Administration (MBA), Business Analytics & Strategy',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(711,709,NULL,NULL,'Date','Sep 2012 - Jun 2014',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(712,708,NULL,NULL,'Berkeley',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,2,'0',NULL,'2025-04-22 23:30:45'),
(713,712,NULL,NULL,'Title','Bachelor of Science (BSc), Information Systems & Data Science',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(714,712,NULL,NULL,'Date','Sep 2008 - Jun 2012',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(715,708,NULL,NULL,'San Francisco Bay High School',NULL,NULL,NULL,NULL,NULL,NULL,NULL,1,3,'0',NULL,'2025-04-22 23:30:45'),
(716,715,NULL,NULL,'Title','High School Diploma',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(717,715,NULL,NULL,'Date','Sep 2004 - Jun 2008',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:30:45'),
(718,NULL,6,NULL,'Interests',NULL,'<p>Please see my portfolio at https://www.jeffmcferrin.com</p>\n<p><strong>References are available upon request.</strong></p>',NULL,NULL,NULL,NULL,NULL,1,9,'0',NULL,'2025-04-22 23:30:45'),
(719,NULL,7,NULL,'Body',NULL,'<p>Hi, I\'m Jeff McFerrin. I’m a Bay Area-based business analyst with 12+ years of experience turning complex data into clear, actionable strategies for tech-forward companies. I’ve led projects across AI, e-commerce, and cloud infrastructure—always with a focus on making decisions smarter and operations smoother. Whether I’m digging into SQL, designing dashboards, or aligning stakeholders across the boardroom, I thrive on solving real problems with real impact.</p>\n<p><a href=\"/resume\">Resume</a>.</p>\n<p>Let’s connect.</p>',NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:35:33'),
(720,NULL,7,NULL,'1__ferrin.jpg',NULL,NULL,'1__ferrin.jpg',NULL,NULL,NULL,NULL,1,0,'0','Jeff McFerrin - Turning data into strategy, one insight at a time.','2025-04-22 23:51:30'),
(721,NULL,7,NULL,'Heading','Jeff McFerrin',NULL,NULL,NULL,NULL,NULL,NULL,1,0,'0',NULL,'2025-04-22 23:59:12');
/*!40000 ALTER TABLE `data_item` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `image_size`
--

LOCK TABLES `image_size` WRITE;
/*!40000 ALTER TABLE `image_size` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `image_size` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `section_item`
--

LOCK TABLES `section_item` WRITE;
/*!40000 ALTER TABLE `section_item` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `section_item` (`id`, `section_id`, `label`, `friendly_url`, `template`, `position`, `hidden`, `stamp`, `meta`, `user_id`) VALUES (5,0,'Site',NULL,'C',0,'0','2026-05-05 05:57:10',NULL,1),
(6,5,'Resume',NULL,'B',2,'0','2025-04-23 10:15:04',NULL,1),
(7,5,'Splash',NULL,'A',1,'0','2026-05-05 05:57:10',NULL,1);
/*!40000 ALTER TABLE `section_item` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `setting`
--

LOCK TABLES `setting` WRITE;
/*!40000 ALTER TABLE `setting` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `setting` (`id`, `name`, `value`, `vendor_id`) VALUES (1,'title','My cool resume',NULL),
(2,'keywords','resume, cv, work, experience, empathy, elib-cms',NULL),
(3,'description','Use Empathy elib-cms to dynamically edit a resume HTML document, which can be exported and then imported into your favorite word processor of choice! 👌 ',NULL);
/*!40000 ALTER TABLE `setting` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `shippingaddr`
--

LOCK TABLES `shippingaddr` WRITE;
/*!40000 ALTER TABLE `shippingaddr` DISABLE KEYS */;
set autocommit=0;
/*!40000 ALTER TABLE `shippingaddr` ENABLE KEYS */;
UNLOCK TABLES;
commit;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
set autocommit=0;
INSERT INTO `user` (`id`, `email`, `auth`, `username`, `password`, `reg_code`, `active`, `registered`, `activated`, `fullname`, `picture`, `about`) VALUES (1,'mail@mikejw.co.uk',2,'mikejw','$2y$10$ngJDK9ipwxmgPonTbJ1Bu.AvZOftFhUMsF44AalW7RWqTbfVK7hwy','',1,'2024-09-04 08:55:06','2024-09-04 08:55:06','Mike Whiting',NULL,NULL);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
commit;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-05-05  7:33:17
