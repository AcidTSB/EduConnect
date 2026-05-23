# 🔒 Security & Deployment Checklist

Danh sách kiểm tra bảo mật trước khi đưa vào production.

---

## 🛡️ Application Security

### Code Security
- [ ] Không hardcode passwords/secrets
- [ ] Dùng environment variables cho sensitive data
- [ ] Validate tất cả user inputs (SQLi, XSS)
- [ ] Use parameterized queries (JPA handles this)
- [ ] CSRF protection enabled (Spring Security default)
- [ ] CORS properly configured
- [ ] Rate limiting implemented (optional)
- [ ] Log security events (login, authorization failures)

### Authentication & Authorization
- [ ] JWT token expiration set (default: 24h)
- [ ] JWT secret rotated regularly
- [ ] Passwords hashed with BCrypt
- [ ] Role-based access control (RBAC) enforced
- [ ] No privilege escalation possible
- [ ] Session management stateless (JWT)

### Data Protection
- [ ] SQL injection prevention (use JPA)
- [ ] NoSQL injection prevention
- [ ] XSS prevention via output encoding
- [ ] CSRF tokens for state-changing operations
- [ ] Sensitive data not logged
- [ ] PII (Personally Identifiable Info) protected

### Dependencies
- [ ] Dependencies up-to-date
- [ ] No known CVEs in dependencies
- [ ] Maven dependency check: `mvn dependency-check:check`
- [ ] Security patches applied

---

## 🐳 Docker Security

- [ ] Use minimal base image (eclipse-temurin:17-jre)
- [ ] Non-root user in container (not strictly required for learning but good practice)
- [ ] No secrets in Dockerfile or .dockerignore
- [ ] Image scanned for vulnerabilities: `docker scan <image>`
- [ ] Read-only filesystem if possible
- [ ] Resource limits set (memory, CPU)

**Docker build check:**
```bash
docker build -t educonnect-api:latest .
docker scan educonnect-api:latest
```

---

## ☁️ AWS Security

### Credentials & Access
- [ ] AWS credentials never in code
- [ ] Use IAM roles instead of access keys (when possible)
- [ ] MFA enabled for AWS Console
- [ ] Access keys rotated regularly

### Network Security
- [ ] Security Groups properly configured
- [ ] RDS: Port 3306 only accessible from EC2 SG
- [ ] EC2: SSH (22) restricted to specific IPs (not 0.0.0.0/0)
- [ ] Application port (8080) accessible only when needed
- [ ] No default security group usage

### Database Security
- [ ] RDS: Encryption at rest enabled
- [ ] RDS: Backup retention 7+ days
- [ ] RDS: Multi-AZ disabled for Free Tier (OK for learning)
- [ ] Strong master password (15+ chars, mix upper/lower/numbers/symbols)
- [ ] Database user passwords rotated
- [ ] Least privilege database user created

### Application Security
- [ ] Environment variables properly set on EC2
- [ ] `.env` files never committed
- [ ] Docker secrets management (if using Swarm/K8s)
- [ ] Health check endpoint protected
- [ ] Actuator endpoints disabled or protected

---

## 📊 Monitoring & Logging

- [ ] Application logging enabled
- [ ] Error logs captured
- [ ] Access logs configured
- [ ] Log aggregation setup (CloudWatch optional)
- [ ] Alerts configured for:
  - [ ] High CPU usage
  - [ ] Database connection failures
  - [ ] Authentication failures
  - [ ] Application crashes

**CloudWatch check (optional):**
```bash
# View EC2 logs
# Or use tail command
ssh -i key.pem ubuntu@<IP> "tail -f app.log"
```

---

## 🔄 Backup & Disaster Recovery

- [ ] Database backups automated
- [ ] Backup retention policy defined (7+ days)
- [ ] Restore procedure tested
- [ ] Application data backup strategy
- [ ] Disaster recovery plan documented

**RDS Backup:**
- Automated backups enabled
- Backup window configured (off-peak hours)
- Backup retention 7 days minimum

---

## 💰 Cost Optimization (AWS Free Tier)

### Must Do (Free Tier Eligible)
- [x] EC2: t2.micro instance type
- [x] RDS: db.t3.micro instance type
- [x] RDS: Single-AZ (Multi-AZ costs extra)
- [x] Storage: 20 GB SSD free per month

### Don't Do (Extra Charges)
- ❌ NAT Gateway (charged hourly)
- ❌ Load Balancer (charged hourly)
- ❌ Elastic IP (charged if not in use)
- ❌ Data transfer out (beyond free tier)
- ❌ Snapshot storage (beyond free tier)
- ❌ RDS Multi-AZ (doubles cost)
- ❌ RDS Storage autoscaling (can exceed quota)

### Monthly Monitoring
```
Login AWS Console:
1. Go to Billing Dashboard
2. Check estimated charges
3. View service usage breakdown
4. Set cost alert threshold
```

---

## 📝 Pre-Deployment Checklist

### Code Review
- [ ] All tests passing (>70% coverage)
- [ ] Code reviewed by at least 1 person
- [ ] No hardcoded secrets
- [ ] No debug code left
- [ ] README updated

### Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing done
- [ ] API endpoints tested (Postman collection)
- [ ] Error handling verified

### Documentation
- [ ] README.md complete
- [ ] API endpoints documented (Swagger)
- [ ] Deployment guide written
- [ ] Environment variables documented
- [ ] Troubleshooting guide included

### Database
- [ ] Migration scripts created
- [ ] Database schema reviewed
- [ ] Seed data prepared (optional)
- [ ] Backup strategy documented

### Docker & CI/CD
- [ ] Dockerfile builds successfully
- [ ] docker-compose.yml tested locally
- [ ] Image pushed to Docker Hub
- [ ] GitHub Actions workflow passing
- [ ] Image scanned for vulnerabilities

### AWS Setup
- [ ] RDS MySQL created (Free Tier)
- [ ] Security groups configured
- [ ] EC2 t2.micro launched
- [ ] SSH key secure (400 permissions)
- [ ] EC2 has Docker installed
- [ ] RDS connection tested from EC2

---

## 🚀 Go-Live Checklist

1. **Final Testing**
   - [ ] Test API endpoints on AWS
   - [ ] Database connectivity verified
   - [ ] JWT token generation working
   - [ ] Swagger accessible at http://<IP>:8080/swagger-ui.html

2. **Monitoring**
   - [ ] CloudWatch alarms configured
   - [ ] Logs being collected
   - [ ] Health check passing

3. **Backup & Recovery**
   - [ ] Database backup automated
   - [ ] Restore procedure tested
   - [ ] Documentation updated

4. **Documentation**
   - [ ] Deployment steps documented
   - [ ] Troubleshooting guide ready
   - [ ] Contact info for support
   - [ ] Runbook created

5. **Sign-off**
   - [ ] Team lead approval
   - [ ] Security review done
   - [ ] Cost review done
   - [ ] Go/No-Go decision made

---

## 🚨 Emergency Procedures

### Database Down
```bash
# SSH to EC2
ssh -i key.pem ubuntu@<IP>

# Check RDS endpoint (AWS Console)
# Restart RDS if needed (AWS Console)
# Test connection
mysql -h <RDS_ENDPOINT> -u admin -p
```

### Application Crashing
```bash
# SSH to EC2
ssh -i key.pem ubuntu@<IP>

# Check Docker
docker ps
docker logs educonnect-api

# Restart container
docker restart educonnect-api

# Or redeploy
docker pull <image>
docker run -d ... <image>
```

### Out of Memory
```bash
# Stop container
docker stop educonnect-api

# Increase memory limit or optimize code
# Restart
docker run -d -m 512m ...
```

### Security Breach
- Immediately rotate AWS credentials
- Revoke compromised JWT tokens (if possible)
- Check CloudWatch logs for suspicious activity
- Backup data before investigating
- Document incident

---

## 📚 Security Resources

- OWASP Top 10: https://owasp.org/Top10/
- Spring Security: https://spring.io/projects/spring-security
- JWT Best Practices: https://tools.ietf.org/html/rfc8725
- AWS Security: https://aws.amazon.com/security/

---

## ✅ Post-Deployment Monitoring

### Weekly
- [ ] Check AWS billing
- [ ] Review error logs
- [ ] Verify backups completed
- [ ] Check resource utilization

### Monthly
- [ ] Security audit
- [ ] Performance review
- [ ] Dependency updates check
- [ ] Disaster recovery test

### Quarterly
- [ ] Full security assessment
- [ ] Code review for vulnerabilities
- [ ] Architecture review

---

**Security is not a one-time task. It's ongoing! 🔒**
