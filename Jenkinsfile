pipeline {
    agent any

    environment {
        IMAGE_NAME     = 'inventory-api'
        CONTAINER_NAME = 'inventory-container'
        HOST_PORT      = '3000'
        CONTAINER_PORT = '3000'
        IMAGE_TAG      = "${BUILD_NUMBER}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d \
                        --restart unless-stopped \
                        --name ${CONTAINER_NAME} \
                        -p ${HOST_PORT}:${CONTAINER_PORT} \
                        ${IMAGE_NAME}:${IMAGE_TAG}
                '''
            }
        }

        
stage('Verify Deployment') {
    steps {
        sh '''
            echo "Waiting for Inventory API..."

            for attempt in $(seq 1 15); do

                if curl --silent --show-error --fail \
                    http://127.0.0.1:3000/health; then

                    echo ""
                    echo "Health check successful!"
                    exit 0
                fi

                echo "Attempt $attempt failed. Retrying in 2 seconds..."
                sleep 2
            done

            echo "Health check failed after 15 attempts."

            docker logs "$CONTAINER_NAME" || true

            exit 1
        '''
    }
}


    post {
        success {
            echo "Pipeline succeeded: ${IMAGE_NAME}:${IMAGE_TAG} is deployed and healthy on port ${HOST_PORT}."
        }
        failure {
            echo "Pipeline failed for build #${BUILD_NUMBER}. Check the console output for the failed stage."
        }
    }
}
