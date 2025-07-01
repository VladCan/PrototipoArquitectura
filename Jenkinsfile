pipeline {
  agent any

  environment {
    REMOTE_USER = "ubuntu"
    REMOTE_HOST = "34.206.69.5"
    PEM_PATH = "ingesoftKey.pem"
    PATH = "/var/lib/jenkins/.bun/bin:$PATH"
  }
  
  stages {
    stage('📥 Copiar .env.prod') {
      steps {
        withCredentials([file(credentialsId: 'ingesoft.env.prod', variable: 'ENV_FILE')]) {
          sh '''
            echo "📁 Copiando archivo secreto .env.prod a frontend/.env.prod"
            rm -f ./frontend/.env.prod
            cp "$ENV_FILE" ./frontend/.env.prod
          '''
        }
      }
    }
    stage('📁 Subir archivos a servidor remoto') {
      steps {
        withCredentials([sshUserPrivateKey(credentialsId: 'ingesoft-key-EC2', keyFileVariable: 'KEY', usernameVariable: 'USER')]) {
          sh '''
            echo "📁 Subiendo carpeta 'dist' al servidor remoto..."
            scp -i "$KEY" -o StrictHostKeyChecking=no -r ./frontend/dist $USER@$REMOTE_HOST:/home/ubuntu/frontend/

            echo "🚀 Ejecutando script remoto en el servidor..."
            ssh -i "$KEY" -o StrictHostKeyChecking=no $USER@$REMOTE_HOST 'bash /home/ubuntu/frontend/desplegar-remoto.sh'
          '''
        }
      }
    }
    stage('🚀 Despliegue completo (local)') {
      steps {
        sh '''
          echo "🏗 Ejecutando despliegueCompleto.sh"
          chmod +x despliegueCompleto.sh
          ./despliegueCompleto.sh
        '''
      }
    }
  }

  post {
    success {
      echo '✅ Despliegue automatizado completo.'
    }
    failure {
      echo '❌ Falló el despliegue. Revisa los logs de Jenkins.'
    }
  }
}
