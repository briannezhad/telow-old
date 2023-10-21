pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                // Checkout the source code from your Git repository
                script {
                    def scmVars = checkout([$class: 'GitSCM', branches: [[name: 'main']], doGenerateSubmoduleConfigurations: false, extensions: [], submoduleCfg: [], userRemoteConfigs: [[url: 'https://github.com/TelowAI/Telow.git']]])
                }
            }
        }

        stage('Build') {
            steps {
                // Install dependencies and build your Express.js application
                sh 'yarn add'
                sh 'yarn build' 
            }
        }

        stage('Deploy') {
            steps {
                // Deploy your application to an Amazon Lightsail instance using SSH
                script {
                    // Replace these variables with your Lightsail instance details
                    def lightsailInstanceIP = 'your-instance-ip'
                    def lightsailInstanceKey = 'your-ssh-key-file.pem'

                    // Copy your built application to the Lightsail instance
                    sh "scp -i ${lightsailInstanceKey} -o StrictHostKeyChecking=no -r ./dist ubuntu@${lightsailInstanceIP}:~/app"

                    // SSH into the Lightsail instance and restart your Express.js application
                    sh "ssh -i ${lightsailInstanceKey} -o StrictHostKeyChecking=no ubuntu@${lightsailInstanceIP} 'cd ~/app && pm2 restart your-express-app'"
                }
            }
        }
    }

    post {
        success {
            echo 'Deployment successful'
        }
        failure {
            echo 'Deployment failed'
        }
    }
}
