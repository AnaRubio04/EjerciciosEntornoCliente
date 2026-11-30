class EmailNotification { enviar(m){ console.log('EMAIL:',m); } }
class SmsNotification { enviar(m){ console.log('SMS:',m); } }
class PushNotification { enviar(m){ console.log('PUSH:',m); } }

class NotificationFactory {
  static crear(tipo){
    if(tipo==='email') return new EmailNotification();
    if(tipo==='sms') return new SmsNotification();
    if(tipo==='push') return new PushNotification();
    throw new Error('Tipo no válido');
  }
}

const n=NotificationFactory.crear('sms');
n.enviar('Tienes un nuevo mensaje');
