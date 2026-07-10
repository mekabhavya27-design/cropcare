# CropCare Deployment Guide

## Deployment Options

---

## Option 1: AWS Deployment

### Prerequisites
- AWS Account
- AWS CLI installed
- IAM credentials configured

### Step 1: Deploy Backend (EC2)

#### 1.1 Launch EC2 Instance
1. Go to AWS Console → EC2
2. Click "Launch Instance"
3. Select "Ubuntu Server 22.04 LTS"
4. Choose t2.medium instance type
5. Configure security group (open ports 5000, 27017)
6. Launch and download .pem file

#### 1.2 Connect to Instance
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@your-instance-ip
```

#### 1.3 Install Dependencies
```bash
sudo apt update
sudo apt install -y nodejs npm mongodb
```

#### 1.4 Deploy Backend
```bash
cd /home/ubuntu
git clone https://github.com/mekabhavya27-design/CropCare.git
cd CropCare/server
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

### Step 2: Deploy Frontend (S3 + CloudFront)

#### 2.1 Build Frontend
```bash
cd client
npm run build
```

#### 2.2 Create S3 Bucket
1. Go to AWS Console → S3
2. Create bucket (e.g., cropcare-frontend)
3. Enable static website hosting
4. Upload build folder contents

#### 2.3 Create CloudFront Distribution
1. Go to CloudFront
2. Create distribution pointing to S3 bucket
3. Set index.html as default root

### Step 3: Connect RDS Database

1. Go to RDS → Create Database
2. Select MongoDB (or use EC2 MongoDB)
3. Configure security groups
4. Update .env with RDS endpoint

---

## Option 2: Google Cloud Platform (GCP)

### Step 1: Create Project
```bash
gcloud projects create cropcare-project
gcloud config set project cropcare-project
```

### Step 2: Deploy to App Engine

#### Backend
```bash
cd server
gcloud app deploy app.yaml
```

#### Frontend
```bash
cd client
gcloud app deploy
```

### Step 3: Setup Cloud SQL
1. Enable Cloud SQL API
2. Create MongoDB instance
3. Update connection strings in .env

---

## Option 3: DigitalOcean Deployment

### Step 1: Create Droplet
1. Create new Droplet
2. Select Ubuntu 22.04
3. Choose $12/month plan
4. Select datacenter region
5. Create SSH key

### Step 2: Connect & Setup
```bash
ssh root@your_droplet_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
apt install -y nodejs

# Install MongoDB
apt install -y mongodb

# Clone and deploy
git clone https://github.com/mekabhavya27-design/CropCare.git
cd CropCare/server
npm install
npm start
```

### Step 3: Setup Nginx Reverse Proxy
```bash
apt install -y nginx

# Create nginx config
sudo nano /etc/nginx/sites-available/cropcare
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/cropcare /etc/nginx/sites-enabled/

# Restart nginx
sudo systemctl restart nginx
```

---

## Option 4: Heroku Deployment

### Step 1: Install Heroku CLI
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

### Step 2: Login
```bash
heroku login
```

### Step 3: Create App
```bash
heroku create cropcare-app
```

### Step 4: Deploy Backend
```bash
cd server

# Create Procfile
echo "web: npm start" > Procfile

# Add MongoDB URI
heroku config:set MONGODB_URI="your-mongodb-uri"
heroku config:set OPENAI_API_KEY="your-api-key"

# Deploy
git push heroku main
```

### Step 5: Deploy Frontend
```bash
cd ../client

# Build
npm run build

# Create Procfile
echo "web: npm install -g serve && serve -s build" > Procfile

# Deploy
git push heroku main
```

---

## Option 5: Docker Deployment

### Step 1: Build Docker Images
```bash
# Build backend image
cd server
docker build -t cropcare-server:latest .

# Build frontend image
cd ../client
docker build -t cropcare-client:latest .
```

### Step 2: Push to Docker Registry
```bash
# Login to Docker Hub
docker login

# Tag images
docker tag cropcare-server:latest username/cropcare-server:latest
docker tag cropcare-client:latest username/cropcare-client:latest

# Push
docker push username/cropcare-server:latest
docker push username/cropcare-client:latest
```

### Step 3: Deploy with Docker Compose
```bash
docker-compose -f docker-compose.yml up -d
```

---

## Post-Deployment Checklist

- [ ] Database backup configured
- [ ] SSL certificate installed (HTTPS)
- [ ] Environment variables configured
- [ ] API keys secured
- [ ] Monitoring set up
- [ ] Error logging configured
- [ ] Backup strategy implemented
- [ ] CDN configured for static assets
- [ ] Rate limiting enabled
- [ ] CORS properly configured

---

## Environment Variables

Make sure to set these on your production server:

```bash
PORT=5000
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=strong-secret-key
OPENAI_API_KEY=your-api-key
NODE_ENV=production
CLIENT_URL=https://your-domain.com
```

---

## Monitoring & Maintenance

### Enable Monitoring
- Set up cloud monitoring
- Configure alerts for errors
- Monitor API response times
- Track database performance

### Regular Backups
```bash
# Backup MongoDB
mongodump --uri="mongodb://user:pass@host/cropcare"

# Backup to S3
aws s3 cp dump/ s3://cropcare-backups/
```

### Logs
- Configure centralized logging
- Use services like CloudWatch, Stackdriver
- Set up log alerts

---

## SSL Certificate (HTTPS)

### Using Let's Encrypt (Free)
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d your-domain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

---

## Performance Optimization

1. **Enable Caching**
   - Set cache headers
   - Use Redis for session storage
   - Enable CDN

2. **Database Optimization**
   - Create indexes
   - Monitor query performance
   - Archive old data

3. **Code Optimization**
   - Minify frontend code
   - Use gzip compression
   - Implement lazy loading

---

## Troubleshooting Deployment

### Application won't start
- Check logs: `pm2 logs`
- Verify environment variables
- Check port availability
- Verify database connection

### High memory usage
- Check for memory leaks
- Optimize database queries
- Increase server resources

### Slow performance
- Enable caching
- Optimize API endpoints
- Use CDN for static assets
- Scale horizontally

---

## Support & Resources

- [AWS Deployment Guide](https://aws.amazon.com/)
- [GCP Documentation](https://cloud.google.com/docs)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)
- [Heroku Deployment](https://devcenter.heroku.com/)
- [Docker Documentation](https://docs.docker.com/)

---

## Next Steps

1. Choose your deployment platform
2. Follow the specific guide
3. Configure domain name
4. Set up monitoring
5. Launch your application!
