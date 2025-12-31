# Scalability & Architecture Note

## Architecture Overview
The application follows a **Monolithic Client-Server Architecture** for simplicity within the assignment timeframe, but is structured for modularity to support future microservices migration.

### Scalability Strategies
1.  **Horizontal Scaling (Backend)**:
    - The Node.js Express server is stateless (JWT used for auth).
    - Can be deployed across multiple instances behind a Load Balancer (e.g., Nginx, AWS ELB).
    - **Dockerization**: The application can be containerized using Docker (Dockerfile provided below conceptually) for consistent deployment.

2.  **Database Scaling**:
    - **MongoDB Replication**: Use user Replica Sets for high availability.
    - **Sharding**: For massive datasets, sharding tasks by `userId` would ensure distribution.
    - **Caching**: Implement **Redis** to cache `GET /tasks` responses or User sessions if strict revocation is needed (though JWT is stateless).

3.  **Frontend Optimization**:
    - **CDN**: Serve static assets (Vite build) via CDN.
    - **Lazy Loading**: React `React.lazy()` can satisfy route-based code splitting to reduce initial load time.

4.  **Security Measures**:
    - **Rate Limiting**: Use `express-rate-limit` to prevent Abuse.
    - **Helmet**: Use `helmet` middleware for security headers.
    - **Input Validation**: Validate all inputs using `Joi` or `express-validator` (Presently validated in Controller).

## Future Improvements for Production
- **Microservices**: Split `Auth` and `Task` services if domains grow complex.
- **CI/CD**: Github Actions for automated testing and deployment.
- **Logging**: Integrate centralized logging (e.g., ELK Stack, Datadog).
