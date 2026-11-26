# CivicBridge

### Connecting Citizens. Improving Cities.

A full-stack smart civic infrastructure reporting, monitoring and resolution platform designed to bridge the communication gap between citizens and municipal authorities.

---

## About the Project

CivicBridge is a web-based public infrastructure issue management system that enables citizens to report everyday civic problems, track complaint progress, participate in community improvement and verify infrastructure repairs.

Traditional civic complaint systems often suffer from delayed responses, limited transparency, duplicate complaints and insufficient communication between citizens and government departments.

CivicBridge addresses these challenges by providing a centralized digital platform that integrates location-based reporting, photographic evidence, intelligent complaint prioritization, interactive maps, department assignment and transparent resolution tracking.

The platform provides dedicated interfaces for citizens, municipal staff and administrators, ensuring efficient complaint management and accountability.

## Project Objectives

- Simplify the process of reporting public infrastructure problems.
- Improve communication between citizens and municipal authorities.
- Provide transparent complaint status tracking.
- Reduce duplicate infrastructure complaints.
- Prioritize urgent public infrastructure problems.
- Improve accountability through photographic resolution evidence.
- Encourage community participation in civic development.
- Visualize infrastructure problems using interactive geographic maps.
- Support data-driven municipal decision-making.

## Key Features

### 1. Citizen Authentication

- Secure citizen registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Dedicated citizen, staff and administrator interfaces.

### 2. Photograph-Based Complaint Reporting

Citizens can submit infrastructure complaints with photographic evidence.

Complaint information includes:

- Complaint title
- Detailed description
- Infrastructure category
- Address
- Geographic coordinates
- Supporting photograph

Supported complaint categories include road damage, garbage accumulation, water leakage, damaged streetlights, drainage problems and other public infrastructure concerns.

### 3. GPS Location Tagging

Citizens can identify the exact geographic location of infrastructure problems using:

- Browser-based GPS detection.
- Manual location selection.
- Latitude and longitude coordinates.
- Location-based complaint visualization.

This helps municipal staff identify the affected area more efficiently.

### 4. Smart Duplicate Complaint Detection

The system checks existing complaints using complaint categories and geographic proximity to identify potentially duplicate reports.

This reduces redundant complaints and helps municipal authorities focus their resources on distinct infrastructure problems.

### 5. Automatic Department Routing

Complaints are automatically assigned to relevant municipal departments according to their category.

| Complaint Category | Responsible Department |
|---|---|
| Road Damage | Public Works Department |
| Garbage | Sanitation Department |
| Water Leakage | Water Supply Department |
| Streetlight | Electrical Department |
| Drainage | Drainage Department |
| Other | General Administration |

### 6. Intelligent Priority Scoring

CivicBridge uses a rule-based priority scoring mechanism to help identify complaints that require greater attention.

Priority calculations consider factors such as:

- Complaint category
- Community support
- Complaint waiting time
- Potential urgency associated with the infrastructure problem

This feature supports more effective complaint management and resource allocation.

### 7. Interactive City Map

An interactive geographic map displays the locations of reported infrastructure issues.

Map functionality includes:

- Individual complaint markers.
- Geographic location visualization.
- Status-based marker identification.
- Map zooming and navigation.
- Complaint filtering.
- Access to complaint details.
- Location-based infrastructure monitoring.

The map uses Leaflet and OpenStreetMap.

### 8. City Infrastructure Heatmap

The infrastructure density visualization helps identify areas containing high concentrations of active civic complaints.

Municipal authorities can use this information to identify infrastructure problem hotspots and areas requiring additional attention.

### 9. Complaint Status Tracking

Citizens can monitor their complaints throughout the resolution process.

The complaint lifecycle includes:

- Submitted
- Under Review
- Assigned
- In Progress
- Resolved
- Rejected

Each complaint maintains a progress timeline containing status updates and relevant information.

### 10. Community Support

Citizens can support infrastructure complaints reported by other users.

Community support helps highlight problems affecting multiple residents and encourages collective participation in civic development.

### 11. Before-and-After Resolution Evidence

Municipal staff can provide photographic evidence of completed infrastructure repairs.

Citizens can compare the original complaint photograph with the uploaded resolution photograph to evaluate the reported repair.

### 12. Citizen-Verified Resolution

Citizens who reported an infrastructure problem can verify whether the issue has been successfully resolved.

This introduces an additional layer of accountability into the complaint resolution process.

### 13. Complaint Reopening

If a resolved infrastructure problem continues to exist, the reporting citizen can reopen the complaint for further attention.

This helps prevent unresolved problems from being permanently marked as completed.

### 14. Repair Quality Rating

Citizens can provide ratings for completed infrastructure repairs.

The feedback mechanism helps evaluate the quality of municipal services and completed maintenance work.

### 15. Overdue Complaint Monitoring

The platform identifies complaints that have remained unresolved beyond predefined waiting periods.

Overdue and escalation indicators help municipal authorities identify complaints requiring additional attention.

### 16. Complaint Search and Filtering

Users can explore reported infrastructure problems using search and filtering options.

Complaints can be organized according to relevant characteristics such as category, status and location.

### 17. Complaint Bookmarks and Sharing

Users can bookmark infrastructure complaints for future reference and share complaint links with other community members.

### 18. Public Transparency Dashboard

The transparency dashboard provides an overview of infrastructure complaint activity.

It displays information such as:

- Total reported complaints
- Active complaints
- Resolved complaints
- Pending complaints
- Overdue complaints
- Escalation indicators
- Complaint category statistics
- Resolution performance

This promotes transparency and public awareness of infrastructure maintenance activities.

## User Roles

### Citizen

Citizens can:

- Create an account and log in.
- Report infrastructure problems.
- Upload photographic evidence.
- Select complaint locations.
- Track submitted complaints.
- Explore public complaints.
- Support community complaints.
- View the interactive city map.
- Verify completed repairs.
- Reopen unresolved problems.
- Rate repair quality.

### Municipal Staff

Municipal staff can:

- View reported infrastructure complaints.
- Review complaint information.
- Monitor complaint priorities.
- Update complaint status.
- Provide progress updates.
- Upload resolution photographs.
- Monitor overdue complaints.

### Administrator

Administrators can:

- Access the administrative dashboard.
- Monitor infrastructure complaints.
- Review complaint progress.
- Update complaint statuses.
- Monitor resolution statistics.
- Identify overdue and escalated complaints.
- Oversee complaint management activities.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| TypeScript | Type-safe frontend development |
| Vite | Frontend development and build tooling |
| HTML5 | Web page structure |
| CSS3 | Responsive styling and animations |
| React Router | Client-side navigation |
| Axios | Frontend and backend communication |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| JSON File Storage | Persistent data storage |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Multer | Photograph upload management |
| Leaflet | Interactive geographic maps |
| OpenStreetMap | Geographic map tiles |
| Git | Version control |
| GitHub | Source code hosting |
| Visual Studio Code | Development environment |

## System Architecture

CivicBridge follows a client-server architecture with a separate frontend, backend and persistent storage layer.

```text
                 CIVICBRIDGE USERS
                         |
          +--------------+--------------+
          |              |              |
       Citizen         Staff          Admin
          |              |              |
          +--------------+--------------+
                         |
                  React Frontend
                         |
                  REST API / Axios
                         |
                 Express.js Backend
                         |
          +--------------+--------------+
          |              |              |
    Authentication    Complaint      File Upload
       Module          Management      Module
          |              |              |
          +--------------+--------------+
                         |
                  JSON File Storage
                         |
              Users / Complaints / Images
```

### Presentation Layer

The React and TypeScript frontend provides responsive user interfaces, dashboards, forms, maps and complaint visualization.

### Application Layer

The Node.js and Express backend processes authentication, complaint management, department routing, priority scoring, resolution updates and file uploads.

### Data Storage Layer

JSON files store user accounts, complaint records, status updates and related information. Uploaded photographs are maintained in the backend uploads directory.

CivicBridge does not require a separate relational or NoSQL database installation.

## Project Structure

```text
CivicBridge/
│
├── backend/
│   ├── data/
│   │   ├── users.json
│   │   └── complaints.json
│   ├── uploads/
│   ├── scripts/
│   ├── src/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Application Workflow

1. A citizen registers or logs into CivicBridge.
2. The citizen submits an infrastructure complaint.
3. Photographic evidence and geographic coordinates are recorded.
4. The system checks for potentially duplicate complaints.
5. The complaint is assigned to the relevant department.
6. Municipal staff review and update the complaint status.
7. Citizens track complaint progress through their dashboard.
8. Staff upload resolution evidence after completing repairs.
9. The reporting citizen verifies the resolution and provides feedback.
10. If the problem persists, the citizen can reopen the complaint.

## User Interface and User Experience

CivicBridge incorporates a modern, responsive and accessible interface designed to simplify civic engagement.

Design characteristics include:

- Professional civic-oriented visual identity.
- Responsive navigation.
- Consistent typography and spacing.
- Interactive complaint cards.
- Photographic infrastructure visualization.
- Status-based visual indicators.
- Smooth transitions and hover effects.
- Accessible form controls.
- Dashboard-based information organization.
- Mobile-friendly layouts.
- Reduced-motion support.

## Installation and Setup

### Prerequisites

Ensure the following software is installed:

- Node.js
- npm
- Git
- Visual Studio Code
- A modern web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/aashrithar21/CIVIC_BRIDGE.git
cd CIVIC_BRIDGE
```

### Step 2: Configure the Backend

```bash
cd backend
npm ci
```

Create a `.env` file in the backend directory if one is not already available.

```env
PORT=5000
JWT_SECRET=replace_with_a_secure_random_secret
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Replace the example secret with the generated value.

Start the backend server:

```bash
npm run dev
```

Backend server:

```text
http://localhost:5000
```

### Step 3: Configure the Frontend

Open a separate terminal from the project root directory.

```bash
cd frontend
npm ci
npm run dev -- --port 5173 --strictPort
```

### Step 4: Access CivicBridge

Open the following address in a web browser:

```text
http://localhost:5173
```

Keep both frontend and backend terminals running while using the application.

An internet connection is required for loading OpenStreetMap map tiles.

## Core API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a citizen |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user details |
| GET | `/api/complaints` | Retrieve public complaints |
| POST | `/api/complaints` | Submit a new complaint |
| GET | `/api/complaints/my` | Retrieve citizen complaints |
| GET | `/api/complaints/:id` | Retrieve complaint details |
| POST | `/api/complaints/:id/support` | Support a complaint |
| PATCH | `/api/complaints/:id/status` | Update complaint status |

Additional resolution-related functionality supports photographic repair evidence, citizen verification, complaint reopening and repair feedback.

## Application Screenshots

### Homepage

![CivicBridge Homepage](screenshots/homepage.png)

### Citizen Registration and Login

![Authentication](screenshots/login.png)

### Citizen Dashboard

![Citizen Dashboard](screenshots/citizen-dashboard.png)

### Report Infrastructure Issue

![Report Issue](screenshots/report-issue.png)

### Explore Complaints

![Explore Complaints](screenshots/explore-issues.png)

### Complaint Details and Tracking

![Complaint Details](screenshots/complaint-details.png)

### Interactive City Map

![City Map](screenshots/city-map.png)

### Infrastructure Heatmap

![Infrastructure Heatmap](screenshots/heatmap.png)

### Municipal Staff Dashboard

![Staff Dashboard](screenshots/staff-dashboard.png)

### Administrator Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

### Resolution Verification

![Resolution Verification](screenshots/resolution-verification.png)

### Public Transparency Dashboard

![Transparency Dashboard](screenshots/transparency-dashboard.png)

## Security Features

- JWT-based user authentication.
- Secure password hashing.
- Role-based authorization.
- Protected application routes.
- Server-side complaint validation.
- Photograph file type and size restrictions.
- Environment-based secret configuration.
- Restricted administrative functionality.

## Current Limitations

- JSON file storage is suitable for academic demonstrations and small-scale usage but has scalability limitations.
- Priority scoring uses predefined rules rather than trained artificial intelligence models.
- Duplicate detection does not currently use advanced photographic recognition.
- Escalation indicators do not automatically notify government authorities.
- Map tiles require internet connectivity.
- Sample complaint photographs and locations are illustrative demonstration data.
- Production deployment would require additional security, privacy, scalability and performance testing.

## Future Enhancements

- AI-powered photographic infrastructure damage recognition.
- Advanced semantic duplicate complaint detection.
- Predictive complaint resolution times.
- Automatic complaint escalation notifications.
- Multilingual support for English, Telugu and Hindi.
- Voice-based complaint reporting.
- QR code-based infrastructure reporting.
- Offline complaint submission and synchronization.
- AI-powered civic assistant.
- Hyperlocal infrastructure notifications.
- Community improvement proposals and voting.
- Neighbourhood health index.
- Citizen contribution points and achievement badges.
- Weather-based infrastructure risk alerts.
- Infrastructure asset management.
- Automated monthly civic performance reports.
- Community discussion forum.
- Migration to a scalable database.
- Mobile application development.
- Integration with municipal government systems.

## Expected Social Impact

CivicBridge aims to contribute towards:

- Cleaner and safer neighbourhoods.
- Faster identification of infrastructure problems.
- Improved municipal accountability.
- Greater citizen participation.
- Better allocation of public maintenance resources.
- Transparent civic governance.
- Sustainable urban infrastructure development.

## Academic Project Details

| Particular | Details |
|---|---|
| Project Name | CivicBridge |
| Project Domain | Smart City and Civic Technology |
| Student Name | R.Aashritha |
| Roll Number | 2403A51084 |
| Batch | 03 |
| Course | Software Engineering and System Design |
| Course Code | 24CS301PC311 |
| Faculty Guide | Dr. C Madan Kumar |
| Designation | Associate Professor |
| Department | Computer Science & Artificial Intelligence |
| Institution | SR University |
| Location | Warangal, Telangana, India |
| Academic Year | 2026–2027 |

## Conclusion

CivicBridge demonstrates how modern web technologies can improve public infrastructure complaint management through digital reporting, geographic visualization, transparent tracking and community participation.

By connecting citizens and municipal authorities through a unified platform, CivicBridge promotes accountability, efficient communication and collaborative urban development.

The project provides a foundation for future smart city solutions and technology-driven civic governance.

---

### CivicBridge — Connecting Citizens. Improving Cities.

Developed as part of the Software Engineering and System Design course at SR University.
