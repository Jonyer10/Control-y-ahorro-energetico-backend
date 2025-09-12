# Control-y-ahorro-energetico
Optimizar y mejorar el uso de la energía de los apartamentos en un conjunto residencial de Bogotá, desarrollando una pagina web que permita inspeccionar las estadísticas y el consumo de sus usuarios, esto permitirá una reducción de consumo de energético garantizando una energía limpia mediante recomendaciones en base a las estadísticas del consumo de cada apartamento, por ejemplo ya que no hay una persona encargada que lleve un control general o individual del consumo de los apartamentos, por lo cual se hace del consumo energético innecesario, se espera que al principio de lanzada la plataforma digital, sea de gran ayuda generado resultados favorables en ahorro energético, en la fase inicial de 3 meses, la plataforma digital esta orientada a consolidarse en un ámbito local, permitiendo validar su funcionamiento, mejorar la experiencia de los usuarios y garantizar la estabilidad técnica A mediano plazo, se espera que la plataforma logre una expansión progresiva hacia un mayor número de usuarios y entidades, incrementando su cobertura a nivel regional. Este crecimiento permitirá integrar nuevas funcionalidades, ampliar a base de datos y optimizar los procesos de interacción con los distintos actores involucrados. Finalmente, a largo plazo, la plataforma busca consolidarse como una herramienta de referencia nacional e incluso internacional, ampliando significativamente s cobertura y capacidad de integración con otras soluciones tecnológicas. Esto se traducirá en un ecosistema digital robusto, escalable y sostenible, capaz de responder a las demandas futuras del sector. 
estructura del backend

control-ahorro-energetico-backend/
│── src/
│   ├── app.js              # Punto de arranque del servidor Express
│   ├── config/             # Configuración (base de datos, variables)
│   │   ├── db.js
│   │   ├── env.js
│   ├── domain/             # Entidades y lógica de negocio
│   │   ├── user.js
│   │   ├── energy.js
│   ├── infrastructure/     # Adaptadores (DB, API externa, etc.)
│   │   ├── repositories/
│   │   │   ├── userRepository.js
│   │   │   ├── energyRepository.js
│   │   ├── models/         # Modelos DB (si usas Sequelize o Mongoose)
│   ├── application/        # Casos de uso (services)
│   │   ├── userService.js
│   │   ├── energyService.js
│   ├── interfaces/         # Controladores y rutas (puertos entrantes)
│   │   ├── routes/
│   │   │   ├── userRoutes.js
│   │   │   ├── energyRoutes.js
│   │   ├── controllers/
│   │   │   ├── userController.js
│   │   │   ├── energyController.js
│── package.json
│── .gitignore
│── README.md

src/
│── domain/
│   ├── auth.js                # Entidad auth (puede ser mínima, solo email/pass)
│
│── repositories/
│   ├── authRepository.js      # Funciones para buscar usuarios en DB
│
│── application/
│   ├── authService.js         # Lógica de negocio (registro/login)
│
│── interfaces/
│   ├── routes/
│   │   ├── authRoutes.js      # Endpoints de login/registro
│   ├── controllers/
│   │   ├── authController.js  # Controlador para auth