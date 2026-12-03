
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
                withCredentials([sshUserPrivateKey(credentialsId: 'azure-vm-ssh', keyFileVariable: 'KEY', usernameVariable: 'U')]) {
                    sh '''
                        SSH="ssh -i $KEY -o StrictHostKeyChecking=no $U@52.141.46.65"
                        docker save resqplate-frontend:jenkins | gzip | $SSH 'gunzip | docker load'
                        $SSH 'docker rm -f resqplate-frontend 2>/dev/null; docker run -d --name resqplate-frontend --restart unless-stopped -p 80:80 resqplate-frontend:jenkins'
                    '''
                }
            }
        }
    }
}
