pipeline {
    agent any

    stages {

        stage('Git Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/YOUR_USERNAME/devops-learning-hub.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t devops-learning-hub:latest .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh 'docker rm -f devops-hub || true'
                sh 'docker run -d --name devops-hub -p 8081:80 devops-learning-hub:latest'
            }
        }
    }
}
