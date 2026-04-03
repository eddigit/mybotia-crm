import { RuleTester } from 'oxlint/plugins-dev';

import { rule, RULE_NAME } from './enforce-module-boundaries';

const depConstraints = [
  {
    sourceTag: 'scope:frontend',
    onlyDependOnLibsWithTags: ['scope:shared', 'scope:frontend'],
  },
  {
    sourceTag: 'scope:backend',
    onlyDependOnLibsWithTags: ['scope:shared', 'scope:backend'],
  },
  {
    sourceTag: 'scope:shared',
    onlyDependOnLibsWithTags: ['scope:shared'],
  },
];

const ruleTester = new RuleTester();

ruleTester.run(RULE_NAME, rule, {
  valid: [
    {
      code: "import { isDefined } from 'mybotia-shared';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-front/src/utils.ts',
    },
    {
      code: "import { Button } from 'mybotia-ui';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-front/src/components.tsx',
    },
    {
      code: "import { isDefined } from 'mybotia-shared';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-server/src/utils.ts',
    },
    {
      code: "import { helper } from './local';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-front/src/utils.ts',
    },
    {
      code: "import lodash from 'lodash';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-front/src/utils.ts',
    },
    {
      code: "import { isDefined } from 'mybotia-shared';",
      options: [{ depConstraints: [] }],
      filename: '/project/packages/mybotia-front/src/utils.ts',
    },
  ],
  invalid: [
    {
      code: "import { ServerService } from 'mybotia-server';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-front/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { Component } from 'mybotia-front';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-server/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { Component } from 'mybotia-front';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-shared/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
    {
      code: "import { ServerThing } from 'mybotia-server';",
      options: [{ depConstraints }],
      filename: '/project/packages/mybotia-shared/src/bad-import.ts',
      errors: [{ messageId: 'moduleBoundaryViolation' }],
    },
  ],
});
