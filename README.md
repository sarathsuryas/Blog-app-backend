src/
│
├── main.ts
├── app.module.ts
│
├── config/                        # Configuration layer
│   ├── configuration.ts
│   ├── database.config.ts
│   ├── jwt.config.ts
│   └── validation.schema.ts      # Joi/env validation
│
├── common/                        # Shared reusable logic
│   ├── abstract/
│   │   ├── base.repository.ts
│   │   └── base.schema.ts
│   │
│   ├── decorators/
│   ├── filters/
│   │   └── http-exception.filter.ts
│   │
│   ├── guards/
│   │   └── auth.guard.ts
│   │
│   ├── interceptors/
│   │   └── logging.interceptor.ts
│   │
│   ├── pipes/
│   │   └── validation.pipe.ts
│   │
│   ├── constants/
│   │   └── tokens.ts
│   │
│   └── utils/
│       └── pagination.util.ts
│
├── database/
│   ├── mongodb.module.ts
│   └── mongodb.service.ts
│
├── modules/
│
│   ├── auth/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── strategies/
│   │   ├── dtos/
│   │   ├── schemas/
│   │   ├── repositories/
│   │   └── auth.module.ts
│
│   ├── users/
│   │   ├── controllers/
│   │   │   └── user.controller.ts
│   │   │
│   │   ├── services/
│   │   │   └── user.service.ts
│   │   │
│   │   ├── repositories/
│   │   │   ├── user.repository.interface.ts
│   │   │   └── user.repository.ts
│   │   │
│   │   ├── schemas/
│   │   │   └── user.schema.ts
│   │   │
│   │   ├── dtos/
│   │   │   ├── create-user.dto.ts
│   │   │   ├── update-user.dto.ts
│   │   │   └── query-user.dto.ts
│   │   │
│   │   ├── interfaces/
│   │   │   └── user.interface.ts
│   │   │
│   │   ├── providers/
│   │   │   └── user.provider.ts
│   │   │
│   │   └── user.module.ts
│
│   └── posts/
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       ├── schemas/
│       ├── dtos/
│       └── posts.module.ts
│
├── shared/                        # Cross-module shared logic
│   ├── services/
│   │   └── email.service.ts
│   └── modules/
│       └── logger.module.ts
│
└── types/
    └── global.d.ts