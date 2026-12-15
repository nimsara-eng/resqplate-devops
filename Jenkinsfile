pipeline {
    agent { label 'rootless-docker' }

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
        timestamps()
    }

    triggers {
        pollSCM('H/5 * * * *')
    }

    parameters {
        booleanParam(
            name: 'DEPLOY_FRONTEND',
            defaultValue: false,
            description: 'Deploy on the Jenkins agent Docker host'
        )
    }

    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Check Docker') {
            steps {
                sh 'docker version'
            }
        }

        stage('Frontend Build and Lint') {
            steps {
                sh '''
                    docker build --target build \
                      -t resqplate-frontend:ci ./frontend

                    docker run --rm \
                      resqplate-frontend:ci npm run lint
                '''
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    docker build -t resqplate-frontend:jenkins ./frontend
                    docker build -t resqplate-backend:jenkins ./backend
                '''
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_TOKEN')]) {
                    sh '''
                        echo "$DH_TOKEN" | docker login -u "$DH_USER" --password-stdin

                        docker tag resqplate-frontend:jenkins $DH_USER/resqplate-frontend:latest
                        docker tag resqplate-backend:jenkins $DH_USER/resqplate-backend:latest

                        docker push $DH_USER/resqplate-frontend:latest
                        docker push $DH_USER/resqplate-backend:latest

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy Frontend') {
            when {
                expression { params.DEPLOY_FRONTEND }
            }

            steps {
                sh '''
                    if docker container inspect resqplate-frontend >/dev/null 2>&1; then
                        docker rm -f resqplate-frontend
                    fi

                    docker run -d \
                      --name resqplate-frontend \
                      --restart unless-stopped \
                      -p 127.0.0.1:8081:80 \
                      resqplate-frontend:jenkins
                '''
            }
        }

        stage('Verify Deployment') {
            when {
                expression { params.DEPLOY_FRONTEND }
            }

            steps {
                sh '''
                    docker exec resqplate-frontend \
                      wget -q -O /dev/null http://127.0.0.1:80/
                '''
            }
        }

        stage('Deploy to Azure') {
            when {
                expression { params.DEPLOY_FRONTEND }
            }

            steps {
                withCredentials([
                    sshUserPrivateKey(credentialsId: 'azure-vm-ssh', keyFileVariable: 'KEY', usernameVariable: 'U'),
                    string(credentialsId: 'mongo-password', variable: 'MONGO_PASSWORD'),
                    string(credentialsId: 'jwt-secret', variable: 'JWT_SECRET'),
                    usernamePassword(credentialsId: 'resqplate-admin', usernameVariable: 'ADMIN_EMAIL', passwordVariable: 'ADMIN_PASSWORD')
                ]) {
                    sh '''
                        VM=52.141.46.65
                        OPTS="-i $KEY -o StrictHostKeyChecking=no"

                        ssh $OPTS $U@$VM 'mkdir -p ~/resqplate'
                        scp $OPTS deploy/compose.yaml $U@$VM:~/resqplate/compose.yaml
                        printf 'MONGO_PASSWORD=%s\nJWT_SECRET=%s\nADMIN_EMAIL=%s\nADMIN_PASSWORD=%s\n' "$MONGO_PASSWORD" "$JWT_SECRET" "$ADMIN_EMAIL" "$ADMIN_PASSWORD" | ssh $OPTS $U@$VM 'cat > ~/resqplate/.env && chmod 600 ~/resqplate/.env'

                        ssh $OPTS $U@$VM 'docker rm -f resqplate-frontend 2>/dev/null; cd ~/resqplate && docker compose pull && docker compose up -d && docker compose ps'
                    '''
                }
            }
        }
    }
}