# Notes Taking Application

A full-stack notes application built with Next.js frontend and FastAPI backend.

## Project Structure

```
notes-app/
├── frontend/          # Next.js application
├── backend/           # FastAPI application
└── README.md          # This file
```

## Tech Stack

### Frontend
- **Framework**: Next.js 14
- **State Management**: Zustand
- **HTTP Client**: Axios with React Query
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (optional)

### Backend
- **Framework**: FastAPI
- **Database**: MySQL
- **Authentication**: JWT-based
- **ORM**: SQLAlchemy

## Development Phases

- **Phase 1**: Project setup and basic structure ✅
- **Phase 2**: Backend API development with authentication
- **Phase 3**: Frontend application with routing and auth
- **Phase 4**: Core CRUD functionality and API integration
- **Phase 5**: UI polish and performance optimization

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- MySQL

### Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Features

- ✅ User Authentication (Sign Up/Sign In)
- ✅ Create, Read, Update, Delete Notes
- ✅ Rich Text Editor
- ✅ Responsive Design
- ✅ SEO Optimization
- ✅ Performance Optimized

## API Endpoints

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /notes` - Get user notes
- `POST /notes` - Create new note
- `PUT /notes/{note_id}` - Update note
- `DELETE /notes/{note_id}` - Delete note

## Design Decisions

### Database Choice: MySQL
- Chosen for ACID compliance and structured data relationships
- Better performance for complex queries involving user-note relationships
- Strong consistency for authentication and data integrity

### Frontend State Management: Zustand
- Lightweight alternative to Redux
- Simple API with minimal boilerplate
- Good TypeScript support

### Authentication: JWT
- Stateless authentication
- Scalable across multiple services
- Industry standard for API authentication

## Development Timeline

- **Phase 1**: Project setup and basic structure
- **Phase 2**: Backend API development with authentication
- **Phase 3**: Frontend application with routing and auth
- **Phase 4**: Core CRUD functionality and API integration
- **Phase 5**: UI polish and performance optimization

## Performance Considerations

- Code splitting implemented in Next.js
- Lazy loading for non-critical components
- Database indexing on frequently queried fields
- API response caching where appropriate
- Image optimization using Next.js built-in features

## External Resources

All code is written from scratch following the assignment requirements. No external code snippets were copied from StackOverflow or other sources.

## License

This project is for assignment purposes only.
