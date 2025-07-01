pipeline {
  agent any

  environment {
    REMOTE_USER = "ubuntu"
    REMOTE_HOST = "34.206.69.5"
    PEM_PATH = "ingesoftKey.pem"
  }

  stages {
    stage('🚀 Despliegue completo (local)') {
      steps {
        sh '''
          echo "🏗 Ejecutando despliegueCompleto.sh"
	        sh 'pwd && ls -l'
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
