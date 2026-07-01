
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model user
 * 
 */
export type user = $Result.DefaultSelection<Prisma.$userPayload>
/**
 * Model pelanggan
 * 
 */
export type pelanggan = $Result.DefaultSelection<Prisma.$pelangganPayload>
/**
 * Model produk
 * 
 */
export type produk = $Result.DefaultSelection<Prisma.$produkPayload>
/**
 * Model transaksi
 * 
 */
export type transaksi = $Result.DefaultSelection<Prisma.$transaksiPayload>
/**
 * Model transaksiitem
 * 
 */
export type transaksiitem = $Result.DefaultSelection<Prisma.$transaksiitemPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  ADMIN: 'ADMIN',
  USER: 'USER'
};

export type Role = (typeof Role)[keyof typeof Role]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **user** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.userDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pelanggan`: Exposes CRUD operations for the **pelanggan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Pelanggans
    * const pelanggans = await prisma.pelanggan.findMany()
    * ```
    */
  get pelanggan(): Prisma.pelangganDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.produk`: Exposes CRUD operations for the **produk** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Produks
    * const produks = await prisma.produk.findMany()
    * ```
    */
  get produk(): Prisma.produkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaksi`: Exposes CRUD operations for the **transaksi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transaksis
    * const transaksis = await prisma.transaksi.findMany()
    * ```
    */
  get transaksi(): Prisma.transaksiDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.transaksiitem`: Exposes CRUD operations for the **transaksiitem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Transaksiitems
    * const transaksiitems = await prisma.transaksiitem.findMany()
    * ```
    */
  get transaksiitem(): Prisma.transaksiitemDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    user: 'user',
    pelanggan: 'pelanggan',
    produk: 'produk',
    transaksi: 'transaksi',
    transaksiitem: 'transaksiitem'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "pelanggan" | "produk" | "transaksi" | "transaksiitem"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      user: {
        payload: Prisma.$userPayload<ExtArgs>
        fields: Prisma.userFieldRefs
        operations: {
          findUnique: {
            args: Prisma.userFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.userFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          findFirst: {
            args: Prisma.userFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.userFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          findMany: {
            args: Prisma.userFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>[]
          }
          create: {
            args: Prisma.userCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          createMany: {
            args: Prisma.userCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.userDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          update: {
            args: Prisma.userUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          deleteMany: {
            args: Prisma.userDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.userUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.userUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$userPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.userGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.userCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      pelanggan: {
        payload: Prisma.$pelangganPayload<ExtArgs>
        fields: Prisma.pelangganFieldRefs
        operations: {
          findUnique: {
            args: Prisma.pelangganFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.pelangganFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>
          }
          findFirst: {
            args: Prisma.pelangganFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.pelangganFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>
          }
          findMany: {
            args: Prisma.pelangganFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>[]
          }
          create: {
            args: Prisma.pelangganCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>
          }
          createMany: {
            args: Prisma.pelangganCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.pelangganDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>
          }
          update: {
            args: Prisma.pelangganUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>
          }
          deleteMany: {
            args: Prisma.pelangganDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.pelangganUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.pelangganUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$pelangganPayload>
          }
          aggregate: {
            args: Prisma.PelangganAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePelanggan>
          }
          groupBy: {
            args: Prisma.pelangganGroupByArgs<ExtArgs>
            result: $Utils.Optional<PelangganGroupByOutputType>[]
          }
          count: {
            args: Prisma.pelangganCountArgs<ExtArgs>
            result: $Utils.Optional<PelangganCountAggregateOutputType> | number
          }
        }
      }
      produk: {
        payload: Prisma.$produkPayload<ExtArgs>
        fields: Prisma.produkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.produkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.produkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>
          }
          findFirst: {
            args: Prisma.produkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.produkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>
          }
          findMany: {
            args: Prisma.produkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>[]
          }
          create: {
            args: Prisma.produkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>
          }
          createMany: {
            args: Prisma.produkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.produkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>
          }
          update: {
            args: Prisma.produkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>
          }
          deleteMany: {
            args: Prisma.produkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.produkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.produkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$produkPayload>
          }
          aggregate: {
            args: Prisma.ProdukAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProduk>
          }
          groupBy: {
            args: Prisma.produkGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProdukGroupByOutputType>[]
          }
          count: {
            args: Prisma.produkCountArgs<ExtArgs>
            result: $Utils.Optional<ProdukCountAggregateOutputType> | number
          }
        }
      }
      transaksi: {
        payload: Prisma.$transaksiPayload<ExtArgs>
        fields: Prisma.transaksiFieldRefs
        operations: {
          findUnique: {
            args: Prisma.transaksiFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.transaksiFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>
          }
          findFirst: {
            args: Prisma.transaksiFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.transaksiFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>
          }
          findMany: {
            args: Prisma.transaksiFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>[]
          }
          create: {
            args: Prisma.transaksiCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>
          }
          createMany: {
            args: Prisma.transaksiCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.transaksiDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>
          }
          update: {
            args: Prisma.transaksiUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>
          }
          deleteMany: {
            args: Prisma.transaksiDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.transaksiUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.transaksiUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiPayload>
          }
          aggregate: {
            args: Prisma.TransaksiAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaksi>
          }
          groupBy: {
            args: Prisma.transaksiGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransaksiGroupByOutputType>[]
          }
          count: {
            args: Prisma.transaksiCountArgs<ExtArgs>
            result: $Utils.Optional<TransaksiCountAggregateOutputType> | number
          }
        }
      }
      transaksiitem: {
        payload: Prisma.$transaksiitemPayload<ExtArgs>
        fields: Prisma.transaksiitemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.transaksiitemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.transaksiitemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>
          }
          findFirst: {
            args: Prisma.transaksiitemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.transaksiitemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>
          }
          findMany: {
            args: Prisma.transaksiitemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>[]
          }
          create: {
            args: Prisma.transaksiitemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>
          }
          createMany: {
            args: Prisma.transaksiitemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.transaksiitemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>
          }
          update: {
            args: Prisma.transaksiitemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>
          }
          deleteMany: {
            args: Prisma.transaksiitemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.transaksiitemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.transaksiitemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$transaksiitemPayload>
          }
          aggregate: {
            args: Prisma.TransaksiitemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransaksiitem>
          }
          groupBy: {
            args: Prisma.transaksiitemGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransaksiitemGroupByOutputType>[]
          }
          count: {
            args: Prisma.transaksiitemCountArgs<ExtArgs>
            result: $Utils.Optional<TransaksiitemCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: userOmit
    pelanggan?: pelangganOmit
    produk?: produkOmit
    transaksi?: transaksiOmit
    transaksiitem?: transaksiitemOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    transaksi: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaksi?: boolean | UserCountOutputTypeCountTransaksiArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountTransaksiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: transaksiWhereInput
  }


  /**
   * Count Type PelangganCountOutputType
   */

  export type PelangganCountOutputType = {
    transaksi: number
  }

  export type PelangganCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaksi?: boolean | PelangganCountOutputTypeCountTransaksiArgs
  }

  // Custom InputTypes
  /**
   * PelangganCountOutputType without action
   */
  export type PelangganCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PelangganCountOutputType
     */
    select?: PelangganCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PelangganCountOutputType without action
   */
  export type PelangganCountOutputTypeCountTransaksiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: transaksiWhereInput
  }


  /**
   * Count Type ProdukCountOutputType
   */

  export type ProdukCountOutputType = {
    transaksiitem: number
  }

  export type ProdukCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaksiitem?: boolean | ProdukCountOutputTypeCountTransaksiitemArgs
  }

  // Custom InputTypes
  /**
   * ProdukCountOutputType without action
   */
  export type ProdukCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProdukCountOutputType
     */
    select?: ProdukCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProdukCountOutputType without action
   */
  export type ProdukCountOutputTypeCountTransaksiitemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: transaksiitemWhereInput
  }


  /**
   * Count Type TransaksiCountOutputType
   */

  export type TransaksiCountOutputType = {
    transaksiitem: number
  }

  export type TransaksiCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaksiitem?: boolean | TransaksiCountOutputTypeCountTransaksiitemArgs
  }

  // Custom InputTypes
  /**
   * TransaksiCountOutputType without action
   */
  export type TransaksiCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransaksiCountOutputType
     */
    select?: TransaksiCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransaksiCountOutputType without action
   */
  export type TransaksiCountOutputTypeCountTransaksiitemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: transaksiitemWhereInput
  }


  /**
   * Models
   */

  /**
   * Model user
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    pelangganId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    pelangganId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    nama: string | null
    email: string | null
    password: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    pelangganId: number | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    nama: string | null
    email: string | null
    password: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    pelangganId: number | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    nama: number
    email: number
    password: number
    role: number
    createdAt: number
    pelangganId: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    pelangganId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    pelangganId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    password?: true
    role?: true
    createdAt?: true
    pelangganId?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    password?: true
    role?: true
    createdAt?: true
    pelangganId?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    password?: true
    role?: true
    createdAt?: true
    pelangganId?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user to aggregate.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type userGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: userWhereInput
    orderBy?: userOrderByWithAggregationInput | userOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: userScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    nama: string
    email: string
    password: string
    role: $Enums.Role
    createdAt: Date
    pelangganId: number | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends userGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type userSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    pelangganId?: boolean
    pelanggan?: boolean | user$pelangganArgs<ExtArgs>
    transaksi?: boolean | user$transaksiArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>



  export type userSelectScalar = {
    id?: boolean
    nama?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    createdAt?: boolean
    pelangganId?: boolean
  }

  export type userOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "email" | "password" | "role" | "createdAt" | "pelangganId", ExtArgs["result"]["user"]>
  export type userInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pelanggan?: boolean | user$pelangganArgs<ExtArgs>
    transaksi?: boolean | user$transaksiArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $userPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "user"
    objects: {
      pelanggan: Prisma.$pelangganPayload<ExtArgs> | null
      transaksi: Prisma.$transaksiPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nama: string
      email: string
      password: string
      role: $Enums.Role
      createdAt: Date
      pelangganId: number | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type userGetPayload<S extends boolean | null | undefined | userDefaultArgs> = $Result.GetResult<Prisma.$userPayload, S>

  type userCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<userFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface userDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['user'], meta: { name: 'user' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {userFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends userFindUniqueArgs>(args: SelectSubset<T, userFindUniqueArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {userFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends userFindUniqueOrThrowArgs>(args: SelectSubset<T, userFindUniqueOrThrowArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends userFindFirstArgs>(args?: SelectSubset<T, userFindFirstArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends userFindFirstOrThrowArgs>(args?: SelectSubset<T, userFindFirstOrThrowArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends userFindManyArgs>(args?: SelectSubset<T, userFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {userCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends userCreateArgs>(args: SelectSubset<T, userCreateArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {userCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends userCreateManyArgs>(args?: SelectSubset<T, userCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a User.
     * @param {userDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends userDeleteArgs>(args: SelectSubset<T, userDeleteArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {userUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends userUpdateArgs>(args: SelectSubset<T, userUpdateArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {userDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends userDeleteManyArgs>(args?: SelectSubset<T, userDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends userUpdateManyArgs>(args: SelectSubset<T, userUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one User.
     * @param {userUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends userUpsertArgs>(args: SelectSubset<T, userUpsertArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends userCountArgs>(
      args?: Subset<T, userCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {userGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends userGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: userGroupByArgs['orderBy'] }
        : { orderBy?: userGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, userGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the user model
   */
  readonly fields: userFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for user.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__userClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pelanggan<T extends user$pelangganArgs<ExtArgs> = {}>(args?: Subset<T, user$pelangganArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    transaksi<T extends user$transaksiArgs<ExtArgs> = {}>(args?: Subset<T, user$transaksiArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the user model
   */
  interface userFieldRefs {
    readonly id: FieldRef<"user", 'Int'>
    readonly nama: FieldRef<"user", 'String'>
    readonly email: FieldRef<"user", 'String'>
    readonly password: FieldRef<"user", 'String'>
    readonly role: FieldRef<"user", 'Role'>
    readonly createdAt: FieldRef<"user", 'DateTime'>
    readonly pelangganId: FieldRef<"user", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * user findUnique
   */
  export type userFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where: userWhereUniqueInput
  }

  /**
   * user findUniqueOrThrow
   */
  export type userFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where: userWhereUniqueInput
  }

  /**
   * user findFirst
   */
  export type userFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * user findFirstOrThrow
   */
  export type userFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which user to fetch.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * user findMany
   */
  export type userFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: userOrderByWithRelationInput | userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing users.
     */
    cursor?: userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * user create
   */
  export type userCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * The data needed to create a user.
     */
    data: XOR<userCreateInput, userUncheckedCreateInput>
  }

  /**
   * user createMany
   */
  export type userCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many users.
     */
    data: userCreateManyInput | userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user update
   */
  export type userUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * The data needed to update a user.
     */
    data: XOR<userUpdateInput, userUncheckedUpdateInput>
    /**
     * Choose, which user to update.
     */
    where: userWhereUniqueInput
  }

  /**
   * user updateMany
   */
  export type userUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update users.
     */
    data: XOR<userUpdateManyMutationInput, userUncheckedUpdateManyInput>
    /**
     * Filter which users to update
     */
    where?: userWhereInput
    /**
     * Limit how many users to update.
     */
    limit?: number
  }

  /**
   * user upsert
   */
  export type userUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * The filter to search for the user to update in case it exists.
     */
    where: userWhereUniqueInput
    /**
     * In case the user found by the `where` argument doesn't exist, create a new user with this data.
     */
    create: XOR<userCreateInput, userUncheckedCreateInput>
    /**
     * In case the user was found with the provided `where` argument, update it with this data.
     */
    update: XOR<userUpdateInput, userUncheckedUpdateInput>
  }

  /**
   * user delete
   */
  export type userDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    /**
     * Filter which user to delete.
     */
    where: userWhereUniqueInput
  }

  /**
   * user deleteMany
   */
  export type userDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to delete
     */
    where?: userWhereInput
    /**
     * Limit how many users to delete.
     */
    limit?: number
  }

  /**
   * user.pelanggan
   */
  export type user$pelangganArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    where?: pelangganWhereInput
  }

  /**
   * user.transaksi
   */
  export type user$transaksiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    where?: transaksiWhereInput
    orderBy?: transaksiOrderByWithRelationInput | transaksiOrderByWithRelationInput[]
    cursor?: transaksiWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransaksiScalarFieldEnum | TransaksiScalarFieldEnum[]
  }

  /**
   * user without action
   */
  export type userDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
  }


  /**
   * Model pelanggan
   */

  export type AggregatePelanggan = {
    _count: PelangganCountAggregateOutputType | null
    _avg: PelangganAvgAggregateOutputType | null
    _sum: PelangganSumAggregateOutputType | null
    _min: PelangganMinAggregateOutputType | null
    _max: PelangganMaxAggregateOutputType | null
  }

  export type PelangganAvgAggregateOutputType = {
    id: number | null
  }

  export type PelangganSumAggregateOutputType = {
    id: number | null
  }

  export type PelangganMinAggregateOutputType = {
    id: number | null
    nama: string | null
    email: string | null
    telepon: string | null
    alamat: string | null
    createdAt: Date | null
  }

  export type PelangganMaxAggregateOutputType = {
    id: number | null
    nama: string | null
    email: string | null
    telepon: string | null
    alamat: string | null
    createdAt: Date | null
  }

  export type PelangganCountAggregateOutputType = {
    id: number
    nama: number
    email: number
    telepon: number
    alamat: number
    createdAt: number
    _all: number
  }


  export type PelangganAvgAggregateInputType = {
    id?: true
  }

  export type PelangganSumAggregateInputType = {
    id?: true
  }

  export type PelangganMinAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    telepon?: true
    alamat?: true
    createdAt?: true
  }

  export type PelangganMaxAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    telepon?: true
    alamat?: true
    createdAt?: true
  }

  export type PelangganCountAggregateInputType = {
    id?: true
    nama?: true
    email?: true
    telepon?: true
    alamat?: true
    createdAt?: true
    _all?: true
  }

  export type PelangganAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which pelanggan to aggregate.
     */
    where?: pelangganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of pelanggans to fetch.
     */
    orderBy?: pelangganOrderByWithRelationInput | pelangganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: pelangganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` pelanggans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` pelanggans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned pelanggans
    **/
    _count?: true | PelangganCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PelangganAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PelangganSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PelangganMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PelangganMaxAggregateInputType
  }

  export type GetPelangganAggregateType<T extends PelangganAggregateArgs> = {
        [P in keyof T & keyof AggregatePelanggan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePelanggan[P]>
      : GetScalarType<T[P], AggregatePelanggan[P]>
  }




  export type pelangganGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: pelangganWhereInput
    orderBy?: pelangganOrderByWithAggregationInput | pelangganOrderByWithAggregationInput[]
    by: PelangganScalarFieldEnum[] | PelangganScalarFieldEnum
    having?: pelangganScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PelangganCountAggregateInputType | true
    _avg?: PelangganAvgAggregateInputType
    _sum?: PelangganSumAggregateInputType
    _min?: PelangganMinAggregateInputType
    _max?: PelangganMaxAggregateInputType
  }

  export type PelangganGroupByOutputType = {
    id: number
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date
    _count: PelangganCountAggregateOutputType | null
    _avg: PelangganAvgAggregateOutputType | null
    _sum: PelangganSumAggregateOutputType | null
    _min: PelangganMinAggregateOutputType | null
    _max: PelangganMaxAggregateOutputType | null
  }

  type GetPelangganGroupByPayload<T extends pelangganGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PelangganGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PelangganGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PelangganGroupByOutputType[P]>
            : GetScalarType<T[P], PelangganGroupByOutputType[P]>
        }
      >
    >


  export type pelangganSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    email?: boolean
    telepon?: boolean
    alamat?: boolean
    createdAt?: boolean
    transaksi?: boolean | pelanggan$transaksiArgs<ExtArgs>
    user?: boolean | pelanggan$userArgs<ExtArgs>
    _count?: boolean | PelangganCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pelanggan"]>



  export type pelangganSelectScalar = {
    id?: boolean
    nama?: boolean
    email?: boolean
    telepon?: boolean
    alamat?: boolean
    createdAt?: boolean
  }

  export type pelangganOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "email" | "telepon" | "alamat" | "createdAt", ExtArgs["result"]["pelanggan"]>
  export type pelangganInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaksi?: boolean | pelanggan$transaksiArgs<ExtArgs>
    user?: boolean | pelanggan$userArgs<ExtArgs>
    _count?: boolean | PelangganCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $pelangganPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "pelanggan"
    objects: {
      transaksi: Prisma.$transaksiPayload<ExtArgs>[]
      user: Prisma.$userPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nama: string
      email: string
      telepon: string
      alamat: string
      createdAt: Date
    }, ExtArgs["result"]["pelanggan"]>
    composites: {}
  }

  type pelangganGetPayload<S extends boolean | null | undefined | pelangganDefaultArgs> = $Result.GetResult<Prisma.$pelangganPayload, S>

  type pelangganCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<pelangganFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PelangganCountAggregateInputType | true
    }

  export interface pelangganDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['pelanggan'], meta: { name: 'pelanggan' } }
    /**
     * Find zero or one Pelanggan that matches the filter.
     * @param {pelangganFindUniqueArgs} args - Arguments to find a Pelanggan
     * @example
     * // Get one Pelanggan
     * const pelanggan = await prisma.pelanggan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends pelangganFindUniqueArgs>(args: SelectSubset<T, pelangganFindUniqueArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Pelanggan that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {pelangganFindUniqueOrThrowArgs} args - Arguments to find a Pelanggan
     * @example
     * // Get one Pelanggan
     * const pelanggan = await prisma.pelanggan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends pelangganFindUniqueOrThrowArgs>(args: SelectSubset<T, pelangganFindUniqueOrThrowArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pelanggan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {pelangganFindFirstArgs} args - Arguments to find a Pelanggan
     * @example
     * // Get one Pelanggan
     * const pelanggan = await prisma.pelanggan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends pelangganFindFirstArgs>(args?: SelectSubset<T, pelangganFindFirstArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Pelanggan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {pelangganFindFirstOrThrowArgs} args - Arguments to find a Pelanggan
     * @example
     * // Get one Pelanggan
     * const pelanggan = await prisma.pelanggan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends pelangganFindFirstOrThrowArgs>(args?: SelectSubset<T, pelangganFindFirstOrThrowArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Pelanggans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {pelangganFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Pelanggans
     * const pelanggans = await prisma.pelanggan.findMany()
     * 
     * // Get first 10 Pelanggans
     * const pelanggans = await prisma.pelanggan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pelangganWithIdOnly = await prisma.pelanggan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends pelangganFindManyArgs>(args?: SelectSubset<T, pelangganFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Pelanggan.
     * @param {pelangganCreateArgs} args - Arguments to create a Pelanggan.
     * @example
     * // Create one Pelanggan
     * const Pelanggan = await prisma.pelanggan.create({
     *   data: {
     *     // ... data to create a Pelanggan
     *   }
     * })
     * 
     */
    create<T extends pelangganCreateArgs>(args: SelectSubset<T, pelangganCreateArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Pelanggans.
     * @param {pelangganCreateManyArgs} args - Arguments to create many Pelanggans.
     * @example
     * // Create many Pelanggans
     * const pelanggan = await prisma.pelanggan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends pelangganCreateManyArgs>(args?: SelectSubset<T, pelangganCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Pelanggan.
     * @param {pelangganDeleteArgs} args - Arguments to delete one Pelanggan.
     * @example
     * // Delete one Pelanggan
     * const Pelanggan = await prisma.pelanggan.delete({
     *   where: {
     *     // ... filter to delete one Pelanggan
     *   }
     * })
     * 
     */
    delete<T extends pelangganDeleteArgs>(args: SelectSubset<T, pelangganDeleteArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Pelanggan.
     * @param {pelangganUpdateArgs} args - Arguments to update one Pelanggan.
     * @example
     * // Update one Pelanggan
     * const pelanggan = await prisma.pelanggan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends pelangganUpdateArgs>(args: SelectSubset<T, pelangganUpdateArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Pelanggans.
     * @param {pelangganDeleteManyArgs} args - Arguments to filter Pelanggans to delete.
     * @example
     * // Delete a few Pelanggans
     * const { count } = await prisma.pelanggan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends pelangganDeleteManyArgs>(args?: SelectSubset<T, pelangganDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Pelanggans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {pelangganUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Pelanggans
     * const pelanggan = await prisma.pelanggan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends pelangganUpdateManyArgs>(args: SelectSubset<T, pelangganUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Pelanggan.
     * @param {pelangganUpsertArgs} args - Arguments to update or create a Pelanggan.
     * @example
     * // Update or create a Pelanggan
     * const pelanggan = await prisma.pelanggan.upsert({
     *   create: {
     *     // ... data to create a Pelanggan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Pelanggan we want to update
     *   }
     * })
     */
    upsert<T extends pelangganUpsertArgs>(args: SelectSubset<T, pelangganUpsertArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Pelanggans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {pelangganCountArgs} args - Arguments to filter Pelanggans to count.
     * @example
     * // Count the number of Pelanggans
     * const count = await prisma.pelanggan.count({
     *   where: {
     *     // ... the filter for the Pelanggans we want to count
     *   }
     * })
    **/
    count<T extends pelangganCountArgs>(
      args?: Subset<T, pelangganCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PelangganCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Pelanggan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PelangganAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PelangganAggregateArgs>(args: Subset<T, PelangganAggregateArgs>): Prisma.PrismaPromise<GetPelangganAggregateType<T>>

    /**
     * Group by Pelanggan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {pelangganGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends pelangganGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: pelangganGroupByArgs['orderBy'] }
        : { orderBy?: pelangganGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, pelangganGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPelangganGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the pelanggan model
   */
  readonly fields: pelangganFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for pelanggan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__pelangganClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transaksi<T extends pelanggan$transaksiArgs<ExtArgs> = {}>(args?: Subset<T, pelanggan$transaksiArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    user<T extends pelanggan$userArgs<ExtArgs> = {}>(args?: Subset<T, pelanggan$userArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the pelanggan model
   */
  interface pelangganFieldRefs {
    readonly id: FieldRef<"pelanggan", 'Int'>
    readonly nama: FieldRef<"pelanggan", 'String'>
    readonly email: FieldRef<"pelanggan", 'String'>
    readonly telepon: FieldRef<"pelanggan", 'String'>
    readonly alamat: FieldRef<"pelanggan", 'String'>
    readonly createdAt: FieldRef<"pelanggan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * pelanggan findUnique
   */
  export type pelangganFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * Filter, which pelanggan to fetch.
     */
    where: pelangganWhereUniqueInput
  }

  /**
   * pelanggan findUniqueOrThrow
   */
  export type pelangganFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * Filter, which pelanggan to fetch.
     */
    where: pelangganWhereUniqueInput
  }

  /**
   * pelanggan findFirst
   */
  export type pelangganFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * Filter, which pelanggan to fetch.
     */
    where?: pelangganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of pelanggans to fetch.
     */
    orderBy?: pelangganOrderByWithRelationInput | pelangganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for pelanggans.
     */
    cursor?: pelangganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` pelanggans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` pelanggans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of pelanggans.
     */
    distinct?: PelangganScalarFieldEnum | PelangganScalarFieldEnum[]
  }

  /**
   * pelanggan findFirstOrThrow
   */
  export type pelangganFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * Filter, which pelanggan to fetch.
     */
    where?: pelangganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of pelanggans to fetch.
     */
    orderBy?: pelangganOrderByWithRelationInput | pelangganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for pelanggans.
     */
    cursor?: pelangganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` pelanggans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` pelanggans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of pelanggans.
     */
    distinct?: PelangganScalarFieldEnum | PelangganScalarFieldEnum[]
  }

  /**
   * pelanggan findMany
   */
  export type pelangganFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * Filter, which pelanggans to fetch.
     */
    where?: pelangganWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of pelanggans to fetch.
     */
    orderBy?: pelangganOrderByWithRelationInput | pelangganOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing pelanggans.
     */
    cursor?: pelangganWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` pelanggans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` pelanggans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of pelanggans.
     */
    distinct?: PelangganScalarFieldEnum | PelangganScalarFieldEnum[]
  }

  /**
   * pelanggan create
   */
  export type pelangganCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * The data needed to create a pelanggan.
     */
    data: XOR<pelangganCreateInput, pelangganUncheckedCreateInput>
  }

  /**
   * pelanggan createMany
   */
  export type pelangganCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many pelanggans.
     */
    data: pelangganCreateManyInput | pelangganCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * pelanggan update
   */
  export type pelangganUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * The data needed to update a pelanggan.
     */
    data: XOR<pelangganUpdateInput, pelangganUncheckedUpdateInput>
    /**
     * Choose, which pelanggan to update.
     */
    where: pelangganWhereUniqueInput
  }

  /**
   * pelanggan updateMany
   */
  export type pelangganUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update pelanggans.
     */
    data: XOR<pelangganUpdateManyMutationInput, pelangganUncheckedUpdateManyInput>
    /**
     * Filter which pelanggans to update
     */
    where?: pelangganWhereInput
    /**
     * Limit how many pelanggans to update.
     */
    limit?: number
  }

  /**
   * pelanggan upsert
   */
  export type pelangganUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * The filter to search for the pelanggan to update in case it exists.
     */
    where: pelangganWhereUniqueInput
    /**
     * In case the pelanggan found by the `where` argument doesn't exist, create a new pelanggan with this data.
     */
    create: XOR<pelangganCreateInput, pelangganUncheckedCreateInput>
    /**
     * In case the pelanggan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<pelangganUpdateInput, pelangganUncheckedUpdateInput>
  }

  /**
   * pelanggan delete
   */
  export type pelangganDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
    /**
     * Filter which pelanggan to delete.
     */
    where: pelangganWhereUniqueInput
  }

  /**
   * pelanggan deleteMany
   */
  export type pelangganDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which pelanggans to delete
     */
    where?: pelangganWhereInput
    /**
     * Limit how many pelanggans to delete.
     */
    limit?: number
  }

  /**
   * pelanggan.transaksi
   */
  export type pelanggan$transaksiArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    where?: transaksiWhereInput
    orderBy?: transaksiOrderByWithRelationInput | transaksiOrderByWithRelationInput[]
    cursor?: transaksiWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransaksiScalarFieldEnum | TransaksiScalarFieldEnum[]
  }

  /**
   * pelanggan.user
   */
  export type pelanggan$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    where?: userWhereInput
  }

  /**
   * pelanggan without action
   */
  export type pelangganDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the pelanggan
     */
    select?: pelangganSelect<ExtArgs> | null
    /**
     * Omit specific fields from the pelanggan
     */
    omit?: pelangganOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: pelangganInclude<ExtArgs> | null
  }


  /**
   * Model produk
   */

  export type AggregateProduk = {
    _count: ProdukCountAggregateOutputType | null
    _avg: ProdukAvgAggregateOutputType | null
    _sum: ProdukSumAggregateOutputType | null
    _min: ProdukMinAggregateOutputType | null
    _max: ProdukMaxAggregateOutputType | null
  }

  export type ProdukAvgAggregateOutputType = {
    id: number | null
    harga: number | null
    stok: number | null
  }

  export type ProdukSumAggregateOutputType = {
    id: number | null
    harga: number | null
    stok: number | null
  }

  export type ProdukMinAggregateOutputType = {
    id: number | null
    nama: string | null
    rasa: string | null
    harga: number | null
    stok: number | null
    deskripsi: string | null
    gambar: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProdukMaxAggregateOutputType = {
    id: number | null
    nama: string | null
    rasa: string | null
    harga: number | null
    stok: number | null
    deskripsi: string | null
    gambar: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProdukCountAggregateOutputType = {
    id: number
    nama: number
    rasa: number
    harga: number
    stok: number
    deskripsi: number
    gambar: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProdukAvgAggregateInputType = {
    id?: true
    harga?: true
    stok?: true
  }

  export type ProdukSumAggregateInputType = {
    id?: true
    harga?: true
    stok?: true
  }

  export type ProdukMinAggregateInputType = {
    id?: true
    nama?: true
    rasa?: true
    harga?: true
    stok?: true
    deskripsi?: true
    gambar?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProdukMaxAggregateInputType = {
    id?: true
    nama?: true
    rasa?: true
    harga?: true
    stok?: true
    deskripsi?: true
    gambar?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProdukCountAggregateInputType = {
    id?: true
    nama?: true
    rasa?: true
    harga?: true
    stok?: true
    deskripsi?: true
    gambar?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProdukAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which produk to aggregate.
     */
    where?: produkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of produks to fetch.
     */
    orderBy?: produkOrderByWithRelationInput | produkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: produkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` produks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` produks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned produks
    **/
    _count?: true | ProdukCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProdukAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProdukSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProdukMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProdukMaxAggregateInputType
  }

  export type GetProdukAggregateType<T extends ProdukAggregateArgs> = {
        [P in keyof T & keyof AggregateProduk]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProduk[P]>
      : GetScalarType<T[P], AggregateProduk[P]>
  }




  export type produkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: produkWhereInput
    orderBy?: produkOrderByWithAggregationInput | produkOrderByWithAggregationInput[]
    by: ProdukScalarFieldEnum[] | ProdukScalarFieldEnum
    having?: produkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProdukCountAggregateInputType | true
    _avg?: ProdukAvgAggregateInputType
    _sum?: ProdukSumAggregateInputType
    _min?: ProdukMinAggregateInputType
    _max?: ProdukMaxAggregateInputType
  }

  export type ProdukGroupByOutputType = {
    id: number
    nama: string
    rasa: string
    harga: number
    stok: number
    deskripsi: string
    gambar: string | null
    createdAt: Date
    updatedAt: Date
    _count: ProdukCountAggregateOutputType | null
    _avg: ProdukAvgAggregateOutputType | null
    _sum: ProdukSumAggregateOutputType | null
    _min: ProdukMinAggregateOutputType | null
    _max: ProdukMaxAggregateOutputType | null
  }

  type GetProdukGroupByPayload<T extends produkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProdukGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProdukGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProdukGroupByOutputType[P]>
            : GetScalarType<T[P], ProdukGroupByOutputType[P]>
        }
      >
    >


  export type produkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nama?: boolean
    rasa?: boolean
    harga?: boolean
    stok?: boolean
    deskripsi?: boolean
    gambar?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    transaksiitem?: boolean | produk$transaksiitemArgs<ExtArgs>
    _count?: boolean | ProdukCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["produk"]>



  export type produkSelectScalar = {
    id?: boolean
    nama?: boolean
    rasa?: boolean
    harga?: boolean
    stok?: boolean
    deskripsi?: boolean
    gambar?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type produkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nama" | "rasa" | "harga" | "stok" | "deskripsi" | "gambar" | "createdAt" | "updatedAt", ExtArgs["result"]["produk"]>
  export type produkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transaksiitem?: boolean | produk$transaksiitemArgs<ExtArgs>
    _count?: boolean | ProdukCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $produkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "produk"
    objects: {
      transaksiitem: Prisma.$transaksiitemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      nama: string
      rasa: string
      harga: number
      stok: number
      deskripsi: string
      gambar: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["produk"]>
    composites: {}
  }

  type produkGetPayload<S extends boolean | null | undefined | produkDefaultArgs> = $Result.GetResult<Prisma.$produkPayload, S>

  type produkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<produkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProdukCountAggregateInputType | true
    }

  export interface produkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['produk'], meta: { name: 'produk' } }
    /**
     * Find zero or one Produk that matches the filter.
     * @param {produkFindUniqueArgs} args - Arguments to find a Produk
     * @example
     * // Get one Produk
     * const produk = await prisma.produk.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends produkFindUniqueArgs>(args: SelectSubset<T, produkFindUniqueArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Produk that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {produkFindUniqueOrThrowArgs} args - Arguments to find a Produk
     * @example
     * // Get one Produk
     * const produk = await prisma.produk.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends produkFindUniqueOrThrowArgs>(args: SelectSubset<T, produkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Produk that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {produkFindFirstArgs} args - Arguments to find a Produk
     * @example
     * // Get one Produk
     * const produk = await prisma.produk.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends produkFindFirstArgs>(args?: SelectSubset<T, produkFindFirstArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Produk that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {produkFindFirstOrThrowArgs} args - Arguments to find a Produk
     * @example
     * // Get one Produk
     * const produk = await prisma.produk.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends produkFindFirstOrThrowArgs>(args?: SelectSubset<T, produkFindFirstOrThrowArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Produks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {produkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Produks
     * const produks = await prisma.produk.findMany()
     * 
     * // Get first 10 Produks
     * const produks = await prisma.produk.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const produkWithIdOnly = await prisma.produk.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends produkFindManyArgs>(args?: SelectSubset<T, produkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Produk.
     * @param {produkCreateArgs} args - Arguments to create a Produk.
     * @example
     * // Create one Produk
     * const Produk = await prisma.produk.create({
     *   data: {
     *     // ... data to create a Produk
     *   }
     * })
     * 
     */
    create<T extends produkCreateArgs>(args: SelectSubset<T, produkCreateArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Produks.
     * @param {produkCreateManyArgs} args - Arguments to create many Produks.
     * @example
     * // Create many Produks
     * const produk = await prisma.produk.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends produkCreateManyArgs>(args?: SelectSubset<T, produkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Produk.
     * @param {produkDeleteArgs} args - Arguments to delete one Produk.
     * @example
     * // Delete one Produk
     * const Produk = await prisma.produk.delete({
     *   where: {
     *     // ... filter to delete one Produk
     *   }
     * })
     * 
     */
    delete<T extends produkDeleteArgs>(args: SelectSubset<T, produkDeleteArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Produk.
     * @param {produkUpdateArgs} args - Arguments to update one Produk.
     * @example
     * // Update one Produk
     * const produk = await prisma.produk.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends produkUpdateArgs>(args: SelectSubset<T, produkUpdateArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Produks.
     * @param {produkDeleteManyArgs} args - Arguments to filter Produks to delete.
     * @example
     * // Delete a few Produks
     * const { count } = await prisma.produk.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends produkDeleteManyArgs>(args?: SelectSubset<T, produkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Produks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {produkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Produks
     * const produk = await prisma.produk.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends produkUpdateManyArgs>(args: SelectSubset<T, produkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Produk.
     * @param {produkUpsertArgs} args - Arguments to update or create a Produk.
     * @example
     * // Update or create a Produk
     * const produk = await prisma.produk.upsert({
     *   create: {
     *     // ... data to create a Produk
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Produk we want to update
     *   }
     * })
     */
    upsert<T extends produkUpsertArgs>(args: SelectSubset<T, produkUpsertArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Produks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {produkCountArgs} args - Arguments to filter Produks to count.
     * @example
     * // Count the number of Produks
     * const count = await prisma.produk.count({
     *   where: {
     *     // ... the filter for the Produks we want to count
     *   }
     * })
    **/
    count<T extends produkCountArgs>(
      args?: Subset<T, produkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProdukCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Produk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProdukAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProdukAggregateArgs>(args: Subset<T, ProdukAggregateArgs>): Prisma.PrismaPromise<GetProdukAggregateType<T>>

    /**
     * Group by Produk.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {produkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends produkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: produkGroupByArgs['orderBy'] }
        : { orderBy?: produkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, produkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProdukGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the produk model
   */
  readonly fields: produkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for produk.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__produkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transaksiitem<T extends produk$transaksiitemArgs<ExtArgs> = {}>(args?: Subset<T, produk$transaksiitemArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the produk model
   */
  interface produkFieldRefs {
    readonly id: FieldRef<"produk", 'Int'>
    readonly nama: FieldRef<"produk", 'String'>
    readonly rasa: FieldRef<"produk", 'String'>
    readonly harga: FieldRef<"produk", 'Int'>
    readonly stok: FieldRef<"produk", 'Int'>
    readonly deskripsi: FieldRef<"produk", 'String'>
    readonly gambar: FieldRef<"produk", 'String'>
    readonly createdAt: FieldRef<"produk", 'DateTime'>
    readonly updatedAt: FieldRef<"produk", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * produk findUnique
   */
  export type produkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * Filter, which produk to fetch.
     */
    where: produkWhereUniqueInput
  }

  /**
   * produk findUniqueOrThrow
   */
  export type produkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * Filter, which produk to fetch.
     */
    where: produkWhereUniqueInput
  }

  /**
   * produk findFirst
   */
  export type produkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * Filter, which produk to fetch.
     */
    where?: produkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of produks to fetch.
     */
    orderBy?: produkOrderByWithRelationInput | produkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for produks.
     */
    cursor?: produkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` produks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` produks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of produks.
     */
    distinct?: ProdukScalarFieldEnum | ProdukScalarFieldEnum[]
  }

  /**
   * produk findFirstOrThrow
   */
  export type produkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * Filter, which produk to fetch.
     */
    where?: produkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of produks to fetch.
     */
    orderBy?: produkOrderByWithRelationInput | produkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for produks.
     */
    cursor?: produkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` produks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` produks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of produks.
     */
    distinct?: ProdukScalarFieldEnum | ProdukScalarFieldEnum[]
  }

  /**
   * produk findMany
   */
  export type produkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * Filter, which produks to fetch.
     */
    where?: produkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of produks to fetch.
     */
    orderBy?: produkOrderByWithRelationInput | produkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing produks.
     */
    cursor?: produkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` produks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` produks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of produks.
     */
    distinct?: ProdukScalarFieldEnum | ProdukScalarFieldEnum[]
  }

  /**
   * produk create
   */
  export type produkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * The data needed to create a produk.
     */
    data: XOR<produkCreateInput, produkUncheckedCreateInput>
  }

  /**
   * produk createMany
   */
  export type produkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many produks.
     */
    data: produkCreateManyInput | produkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * produk update
   */
  export type produkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * The data needed to update a produk.
     */
    data: XOR<produkUpdateInput, produkUncheckedUpdateInput>
    /**
     * Choose, which produk to update.
     */
    where: produkWhereUniqueInput
  }

  /**
   * produk updateMany
   */
  export type produkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update produks.
     */
    data: XOR<produkUpdateManyMutationInput, produkUncheckedUpdateManyInput>
    /**
     * Filter which produks to update
     */
    where?: produkWhereInput
    /**
     * Limit how many produks to update.
     */
    limit?: number
  }

  /**
   * produk upsert
   */
  export type produkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * The filter to search for the produk to update in case it exists.
     */
    where: produkWhereUniqueInput
    /**
     * In case the produk found by the `where` argument doesn't exist, create a new produk with this data.
     */
    create: XOR<produkCreateInput, produkUncheckedCreateInput>
    /**
     * In case the produk was found with the provided `where` argument, update it with this data.
     */
    update: XOR<produkUpdateInput, produkUncheckedUpdateInput>
  }

  /**
   * produk delete
   */
  export type produkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
    /**
     * Filter which produk to delete.
     */
    where: produkWhereUniqueInput
  }

  /**
   * produk deleteMany
   */
  export type produkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which produks to delete
     */
    where?: produkWhereInput
    /**
     * Limit how many produks to delete.
     */
    limit?: number
  }

  /**
   * produk.transaksiitem
   */
  export type produk$transaksiitemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    where?: transaksiitemWhereInput
    orderBy?: transaksiitemOrderByWithRelationInput | transaksiitemOrderByWithRelationInput[]
    cursor?: transaksiitemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransaksiitemScalarFieldEnum | TransaksiitemScalarFieldEnum[]
  }

  /**
   * produk without action
   */
  export type produkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the produk
     */
    select?: produkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the produk
     */
    omit?: produkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: produkInclude<ExtArgs> | null
  }


  /**
   * Model transaksi
   */

  export type AggregateTransaksi = {
    _count: TransaksiCountAggregateOutputType | null
    _avg: TransaksiAvgAggregateOutputType | null
    _sum: TransaksiSumAggregateOutputType | null
    _min: TransaksiMinAggregateOutputType | null
    _max: TransaksiMaxAggregateOutputType | null
  }

  export type TransaksiAvgAggregateOutputType = {
    id: number | null
    pelangganId: number | null
    userId: number | null
    totalHarga: number | null
  }

  export type TransaksiSumAggregateOutputType = {
    id: number | null
    pelangganId: number | null
    userId: number | null
    totalHarga: number | null
  }

  export type TransaksiMinAggregateOutputType = {
    id: number | null
    kodeTransaksi: string | null
    pelangganId: number | null
    userId: number | null
    totalHarga: number | null
    tanggal: Date | null
    status: string | null
  }

  export type TransaksiMaxAggregateOutputType = {
    id: number | null
    kodeTransaksi: string | null
    pelangganId: number | null
    userId: number | null
    totalHarga: number | null
    tanggal: Date | null
    status: string | null
  }

  export type TransaksiCountAggregateOutputType = {
    id: number
    kodeTransaksi: number
    pelangganId: number
    userId: number
    totalHarga: number
    tanggal: number
    status: number
    _all: number
  }


  export type TransaksiAvgAggregateInputType = {
    id?: true
    pelangganId?: true
    userId?: true
    totalHarga?: true
  }

  export type TransaksiSumAggregateInputType = {
    id?: true
    pelangganId?: true
    userId?: true
    totalHarga?: true
  }

  export type TransaksiMinAggregateInputType = {
    id?: true
    kodeTransaksi?: true
    pelangganId?: true
    userId?: true
    totalHarga?: true
    tanggal?: true
    status?: true
  }

  export type TransaksiMaxAggregateInputType = {
    id?: true
    kodeTransaksi?: true
    pelangganId?: true
    userId?: true
    totalHarga?: true
    tanggal?: true
    status?: true
  }

  export type TransaksiCountAggregateInputType = {
    id?: true
    kodeTransaksi?: true
    pelangganId?: true
    userId?: true
    totalHarga?: true
    tanggal?: true
    status?: true
    _all?: true
  }

  export type TransaksiAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which transaksi to aggregate.
     */
    where?: transaksiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksis to fetch.
     */
    orderBy?: transaksiOrderByWithRelationInput | transaksiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: transaksiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned transaksis
    **/
    _count?: true | TransaksiCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransaksiAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransaksiSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransaksiMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransaksiMaxAggregateInputType
  }

  export type GetTransaksiAggregateType<T extends TransaksiAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaksi]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaksi[P]>
      : GetScalarType<T[P], AggregateTransaksi[P]>
  }




  export type transaksiGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: transaksiWhereInput
    orderBy?: transaksiOrderByWithAggregationInput | transaksiOrderByWithAggregationInput[]
    by: TransaksiScalarFieldEnum[] | TransaksiScalarFieldEnum
    having?: transaksiScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransaksiCountAggregateInputType | true
    _avg?: TransaksiAvgAggregateInputType
    _sum?: TransaksiSumAggregateInputType
    _min?: TransaksiMinAggregateInputType
    _max?: TransaksiMaxAggregateInputType
  }

  export type TransaksiGroupByOutputType = {
    id: number
    kodeTransaksi: string
    pelangganId: number
    userId: number | null
    totalHarga: number
    tanggal: Date
    status: string
    _count: TransaksiCountAggregateOutputType | null
    _avg: TransaksiAvgAggregateOutputType | null
    _sum: TransaksiSumAggregateOutputType | null
    _min: TransaksiMinAggregateOutputType | null
    _max: TransaksiMaxAggregateOutputType | null
  }

  type GetTransaksiGroupByPayload<T extends transaksiGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransaksiGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransaksiGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransaksiGroupByOutputType[P]>
            : GetScalarType<T[P], TransaksiGroupByOutputType[P]>
        }
      >
    >


  export type transaksiSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kodeTransaksi?: boolean
    pelangganId?: boolean
    userId?: boolean
    totalHarga?: boolean
    tanggal?: boolean
    status?: boolean
    pelanggan?: boolean | pelangganDefaultArgs<ExtArgs>
    user?: boolean | transaksi$userArgs<ExtArgs>
    transaksiitem?: boolean | transaksi$transaksiitemArgs<ExtArgs>
    _count?: boolean | TransaksiCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaksi"]>



  export type transaksiSelectScalar = {
    id?: boolean
    kodeTransaksi?: boolean
    pelangganId?: boolean
    userId?: boolean
    totalHarga?: boolean
    tanggal?: boolean
    status?: boolean
  }

  export type transaksiOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kodeTransaksi" | "pelangganId" | "userId" | "totalHarga" | "tanggal" | "status", ExtArgs["result"]["transaksi"]>
  export type transaksiInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    pelanggan?: boolean | pelangganDefaultArgs<ExtArgs>
    user?: boolean | transaksi$userArgs<ExtArgs>
    transaksiitem?: boolean | transaksi$transaksiitemArgs<ExtArgs>
    _count?: boolean | TransaksiCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $transaksiPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "transaksi"
    objects: {
      pelanggan: Prisma.$pelangganPayload<ExtArgs>
      user: Prisma.$userPayload<ExtArgs> | null
      transaksiitem: Prisma.$transaksiitemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      kodeTransaksi: string
      pelangganId: number
      userId: number | null
      totalHarga: number
      tanggal: Date
      status: string
    }, ExtArgs["result"]["transaksi"]>
    composites: {}
  }

  type transaksiGetPayload<S extends boolean | null | undefined | transaksiDefaultArgs> = $Result.GetResult<Prisma.$transaksiPayload, S>

  type transaksiCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<transaksiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransaksiCountAggregateInputType | true
    }

  export interface transaksiDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['transaksi'], meta: { name: 'transaksi' } }
    /**
     * Find zero or one Transaksi that matches the filter.
     * @param {transaksiFindUniqueArgs} args - Arguments to find a Transaksi
     * @example
     * // Get one Transaksi
     * const transaksi = await prisma.transaksi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends transaksiFindUniqueArgs>(args: SelectSubset<T, transaksiFindUniqueArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaksi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {transaksiFindUniqueOrThrowArgs} args - Arguments to find a Transaksi
     * @example
     * // Get one Transaksi
     * const transaksi = await prisma.transaksi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends transaksiFindUniqueOrThrowArgs>(args: SelectSubset<T, transaksiFindUniqueOrThrowArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaksi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiFindFirstArgs} args - Arguments to find a Transaksi
     * @example
     * // Get one Transaksi
     * const transaksi = await prisma.transaksi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends transaksiFindFirstArgs>(args?: SelectSubset<T, transaksiFindFirstArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaksi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiFindFirstOrThrowArgs} args - Arguments to find a Transaksi
     * @example
     * // Get one Transaksi
     * const transaksi = await prisma.transaksi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends transaksiFindFirstOrThrowArgs>(args?: SelectSubset<T, transaksiFindFirstOrThrowArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transaksis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transaksis
     * const transaksis = await prisma.transaksi.findMany()
     * 
     * // Get first 10 Transaksis
     * const transaksis = await prisma.transaksi.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transaksiWithIdOnly = await prisma.transaksi.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends transaksiFindManyArgs>(args?: SelectSubset<T, transaksiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaksi.
     * @param {transaksiCreateArgs} args - Arguments to create a Transaksi.
     * @example
     * // Create one Transaksi
     * const Transaksi = await prisma.transaksi.create({
     *   data: {
     *     // ... data to create a Transaksi
     *   }
     * })
     * 
     */
    create<T extends transaksiCreateArgs>(args: SelectSubset<T, transaksiCreateArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transaksis.
     * @param {transaksiCreateManyArgs} args - Arguments to create many Transaksis.
     * @example
     * // Create many Transaksis
     * const transaksi = await prisma.transaksi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends transaksiCreateManyArgs>(args?: SelectSubset<T, transaksiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Transaksi.
     * @param {transaksiDeleteArgs} args - Arguments to delete one Transaksi.
     * @example
     * // Delete one Transaksi
     * const Transaksi = await prisma.transaksi.delete({
     *   where: {
     *     // ... filter to delete one Transaksi
     *   }
     * })
     * 
     */
    delete<T extends transaksiDeleteArgs>(args: SelectSubset<T, transaksiDeleteArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaksi.
     * @param {transaksiUpdateArgs} args - Arguments to update one Transaksi.
     * @example
     * // Update one Transaksi
     * const transaksi = await prisma.transaksi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends transaksiUpdateArgs>(args: SelectSubset<T, transaksiUpdateArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transaksis.
     * @param {transaksiDeleteManyArgs} args - Arguments to filter Transaksis to delete.
     * @example
     * // Delete a few Transaksis
     * const { count } = await prisma.transaksi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends transaksiDeleteManyArgs>(args?: SelectSubset<T, transaksiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transaksis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transaksis
     * const transaksi = await prisma.transaksi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends transaksiUpdateManyArgs>(args: SelectSubset<T, transaksiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Transaksi.
     * @param {transaksiUpsertArgs} args - Arguments to update or create a Transaksi.
     * @example
     * // Update or create a Transaksi
     * const transaksi = await prisma.transaksi.upsert({
     *   create: {
     *     // ... data to create a Transaksi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaksi we want to update
     *   }
     * })
     */
    upsert<T extends transaksiUpsertArgs>(args: SelectSubset<T, transaksiUpsertArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transaksis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiCountArgs} args - Arguments to filter Transaksis to count.
     * @example
     * // Count the number of Transaksis
     * const count = await prisma.transaksi.count({
     *   where: {
     *     // ... the filter for the Transaksis we want to count
     *   }
     * })
    **/
    count<T extends transaksiCountArgs>(
      args?: Subset<T, transaksiCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransaksiCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaksi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransaksiAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransaksiAggregateArgs>(args: Subset<T, TransaksiAggregateArgs>): Prisma.PrismaPromise<GetTransaksiAggregateType<T>>

    /**
     * Group by Transaksi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends transaksiGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: transaksiGroupByArgs['orderBy'] }
        : { orderBy?: transaksiGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, transaksiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransaksiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the transaksi model
   */
  readonly fields: transaksiFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for transaksi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__transaksiClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    pelanggan<T extends pelangganDefaultArgs<ExtArgs> = {}>(args?: Subset<T, pelangganDefaultArgs<ExtArgs>>): Prisma__pelangganClient<$Result.GetResult<Prisma.$pelangganPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends transaksi$userArgs<ExtArgs> = {}>(args?: Subset<T, transaksi$userArgs<ExtArgs>>): Prisma__userClient<$Result.GetResult<Prisma.$userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    transaksiitem<T extends transaksi$transaksiitemArgs<ExtArgs> = {}>(args?: Subset<T, transaksi$transaksiitemArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the transaksi model
   */
  interface transaksiFieldRefs {
    readonly id: FieldRef<"transaksi", 'Int'>
    readonly kodeTransaksi: FieldRef<"transaksi", 'String'>
    readonly pelangganId: FieldRef<"transaksi", 'Int'>
    readonly userId: FieldRef<"transaksi", 'Int'>
    readonly totalHarga: FieldRef<"transaksi", 'Int'>
    readonly tanggal: FieldRef<"transaksi", 'DateTime'>
    readonly status: FieldRef<"transaksi", 'String'>
  }
    

  // Custom InputTypes
  /**
   * transaksi findUnique
   */
  export type transaksiFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * Filter, which transaksi to fetch.
     */
    where: transaksiWhereUniqueInput
  }

  /**
   * transaksi findUniqueOrThrow
   */
  export type transaksiFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * Filter, which transaksi to fetch.
     */
    where: transaksiWhereUniqueInput
  }

  /**
   * transaksi findFirst
   */
  export type transaksiFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * Filter, which transaksi to fetch.
     */
    where?: transaksiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksis to fetch.
     */
    orderBy?: transaksiOrderByWithRelationInput | transaksiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for transaksis.
     */
    cursor?: transaksiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of transaksis.
     */
    distinct?: TransaksiScalarFieldEnum | TransaksiScalarFieldEnum[]
  }

  /**
   * transaksi findFirstOrThrow
   */
  export type transaksiFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * Filter, which transaksi to fetch.
     */
    where?: transaksiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksis to fetch.
     */
    orderBy?: transaksiOrderByWithRelationInput | transaksiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for transaksis.
     */
    cursor?: transaksiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of transaksis.
     */
    distinct?: TransaksiScalarFieldEnum | TransaksiScalarFieldEnum[]
  }

  /**
   * transaksi findMany
   */
  export type transaksiFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * Filter, which transaksis to fetch.
     */
    where?: transaksiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksis to fetch.
     */
    orderBy?: transaksiOrderByWithRelationInput | transaksiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing transaksis.
     */
    cursor?: transaksiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of transaksis.
     */
    distinct?: TransaksiScalarFieldEnum | TransaksiScalarFieldEnum[]
  }

  /**
   * transaksi create
   */
  export type transaksiCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * The data needed to create a transaksi.
     */
    data: XOR<transaksiCreateInput, transaksiUncheckedCreateInput>
  }

  /**
   * transaksi createMany
   */
  export type transaksiCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many transaksis.
     */
    data: transaksiCreateManyInput | transaksiCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * transaksi update
   */
  export type transaksiUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * The data needed to update a transaksi.
     */
    data: XOR<transaksiUpdateInput, transaksiUncheckedUpdateInput>
    /**
     * Choose, which transaksi to update.
     */
    where: transaksiWhereUniqueInput
  }

  /**
   * transaksi updateMany
   */
  export type transaksiUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update transaksis.
     */
    data: XOR<transaksiUpdateManyMutationInput, transaksiUncheckedUpdateManyInput>
    /**
     * Filter which transaksis to update
     */
    where?: transaksiWhereInput
    /**
     * Limit how many transaksis to update.
     */
    limit?: number
  }

  /**
   * transaksi upsert
   */
  export type transaksiUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * The filter to search for the transaksi to update in case it exists.
     */
    where: transaksiWhereUniqueInput
    /**
     * In case the transaksi found by the `where` argument doesn't exist, create a new transaksi with this data.
     */
    create: XOR<transaksiCreateInput, transaksiUncheckedCreateInput>
    /**
     * In case the transaksi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<transaksiUpdateInput, transaksiUncheckedUpdateInput>
  }

  /**
   * transaksi delete
   */
  export type transaksiDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
    /**
     * Filter which transaksi to delete.
     */
    where: transaksiWhereUniqueInput
  }

  /**
   * transaksi deleteMany
   */
  export type transaksiDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which transaksis to delete
     */
    where?: transaksiWhereInput
    /**
     * Limit how many transaksis to delete.
     */
    limit?: number
  }

  /**
   * transaksi.user
   */
  export type transaksi$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user
     */
    select?: userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user
     */
    omit?: userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: userInclude<ExtArgs> | null
    where?: userWhereInput
  }

  /**
   * transaksi.transaksiitem
   */
  export type transaksi$transaksiitemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    where?: transaksiitemWhereInput
    orderBy?: transaksiitemOrderByWithRelationInput | transaksiitemOrderByWithRelationInput[]
    cursor?: transaksiitemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransaksiitemScalarFieldEnum | TransaksiitemScalarFieldEnum[]
  }

  /**
   * transaksi without action
   */
  export type transaksiDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksi
     */
    select?: transaksiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksi
     */
    omit?: transaksiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiInclude<ExtArgs> | null
  }


  /**
   * Model transaksiitem
   */

  export type AggregateTransaksiitem = {
    _count: TransaksiitemCountAggregateOutputType | null
    _avg: TransaksiitemAvgAggregateOutputType | null
    _sum: TransaksiitemSumAggregateOutputType | null
    _min: TransaksiitemMinAggregateOutputType | null
    _max: TransaksiitemMaxAggregateOutputType | null
  }

  export type TransaksiitemAvgAggregateOutputType = {
    id: number | null
    transaksiId: number | null
    produkId: number | null
    jumlah: number | null
    subtotal: number | null
  }

  export type TransaksiitemSumAggregateOutputType = {
    id: number | null
    transaksiId: number | null
    produkId: number | null
    jumlah: number | null
    subtotal: number | null
  }

  export type TransaksiitemMinAggregateOutputType = {
    id: number | null
    transaksiId: number | null
    produkId: number | null
    jumlah: number | null
    subtotal: number | null
  }

  export type TransaksiitemMaxAggregateOutputType = {
    id: number | null
    transaksiId: number | null
    produkId: number | null
    jumlah: number | null
    subtotal: number | null
  }

  export type TransaksiitemCountAggregateOutputType = {
    id: number
    transaksiId: number
    produkId: number
    jumlah: number
    subtotal: number
    _all: number
  }


  export type TransaksiitemAvgAggregateInputType = {
    id?: true
    transaksiId?: true
    produkId?: true
    jumlah?: true
    subtotal?: true
  }

  export type TransaksiitemSumAggregateInputType = {
    id?: true
    transaksiId?: true
    produkId?: true
    jumlah?: true
    subtotal?: true
  }

  export type TransaksiitemMinAggregateInputType = {
    id?: true
    transaksiId?: true
    produkId?: true
    jumlah?: true
    subtotal?: true
  }

  export type TransaksiitemMaxAggregateInputType = {
    id?: true
    transaksiId?: true
    produkId?: true
    jumlah?: true
    subtotal?: true
  }

  export type TransaksiitemCountAggregateInputType = {
    id?: true
    transaksiId?: true
    produkId?: true
    jumlah?: true
    subtotal?: true
    _all?: true
  }

  export type TransaksiitemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which transaksiitem to aggregate.
     */
    where?: transaksiitemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksiitems to fetch.
     */
    orderBy?: transaksiitemOrderByWithRelationInput | transaksiitemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: transaksiitemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksiitems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksiitems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned transaksiitems
    **/
    _count?: true | TransaksiitemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransaksiitemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransaksiitemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransaksiitemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransaksiitemMaxAggregateInputType
  }

  export type GetTransaksiitemAggregateType<T extends TransaksiitemAggregateArgs> = {
        [P in keyof T & keyof AggregateTransaksiitem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransaksiitem[P]>
      : GetScalarType<T[P], AggregateTransaksiitem[P]>
  }




  export type transaksiitemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: transaksiitemWhereInput
    orderBy?: transaksiitemOrderByWithAggregationInput | transaksiitemOrderByWithAggregationInput[]
    by: TransaksiitemScalarFieldEnum[] | TransaksiitemScalarFieldEnum
    having?: transaksiitemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransaksiitemCountAggregateInputType | true
    _avg?: TransaksiitemAvgAggregateInputType
    _sum?: TransaksiitemSumAggregateInputType
    _min?: TransaksiitemMinAggregateInputType
    _max?: TransaksiitemMaxAggregateInputType
  }

  export type TransaksiitemGroupByOutputType = {
    id: number
    transaksiId: number
    produkId: number
    jumlah: number
    subtotal: number
    _count: TransaksiitemCountAggregateOutputType | null
    _avg: TransaksiitemAvgAggregateOutputType | null
    _sum: TransaksiitemSumAggregateOutputType | null
    _min: TransaksiitemMinAggregateOutputType | null
    _max: TransaksiitemMaxAggregateOutputType | null
  }

  type GetTransaksiitemGroupByPayload<T extends transaksiitemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransaksiitemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransaksiitemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransaksiitemGroupByOutputType[P]>
            : GetScalarType<T[P], TransaksiitemGroupByOutputType[P]>
        }
      >
    >


  export type transaksiitemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    transaksiId?: boolean
    produkId?: boolean
    jumlah?: boolean
    subtotal?: boolean
    produk?: boolean | produkDefaultArgs<ExtArgs>
    transaksi?: boolean | transaksiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transaksiitem"]>



  export type transaksiitemSelectScalar = {
    id?: boolean
    transaksiId?: boolean
    produkId?: boolean
    jumlah?: boolean
    subtotal?: boolean
  }

  export type transaksiitemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "transaksiId" | "produkId" | "jumlah" | "subtotal", ExtArgs["result"]["transaksiitem"]>
  export type transaksiitemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    produk?: boolean | produkDefaultArgs<ExtArgs>
    transaksi?: boolean | transaksiDefaultArgs<ExtArgs>
  }

  export type $transaksiitemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "transaksiitem"
    objects: {
      produk: Prisma.$produkPayload<ExtArgs>
      transaksi: Prisma.$transaksiPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      transaksiId: number
      produkId: number
      jumlah: number
      subtotal: number
    }, ExtArgs["result"]["transaksiitem"]>
    composites: {}
  }

  type transaksiitemGetPayload<S extends boolean | null | undefined | transaksiitemDefaultArgs> = $Result.GetResult<Prisma.$transaksiitemPayload, S>

  type transaksiitemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<transaksiitemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TransaksiitemCountAggregateInputType | true
    }

  export interface transaksiitemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['transaksiitem'], meta: { name: 'transaksiitem' } }
    /**
     * Find zero or one Transaksiitem that matches the filter.
     * @param {transaksiitemFindUniqueArgs} args - Arguments to find a Transaksiitem
     * @example
     * // Get one Transaksiitem
     * const transaksiitem = await prisma.transaksiitem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends transaksiitemFindUniqueArgs>(args: SelectSubset<T, transaksiitemFindUniqueArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Transaksiitem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {transaksiitemFindUniqueOrThrowArgs} args - Arguments to find a Transaksiitem
     * @example
     * // Get one Transaksiitem
     * const transaksiitem = await prisma.transaksiitem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends transaksiitemFindUniqueOrThrowArgs>(args: SelectSubset<T, transaksiitemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaksiitem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiitemFindFirstArgs} args - Arguments to find a Transaksiitem
     * @example
     * // Get one Transaksiitem
     * const transaksiitem = await prisma.transaksiitem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends transaksiitemFindFirstArgs>(args?: SelectSubset<T, transaksiitemFindFirstArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Transaksiitem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiitemFindFirstOrThrowArgs} args - Arguments to find a Transaksiitem
     * @example
     * // Get one Transaksiitem
     * const transaksiitem = await prisma.transaksiitem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends transaksiitemFindFirstOrThrowArgs>(args?: SelectSubset<T, transaksiitemFindFirstOrThrowArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Transaksiitems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiitemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Transaksiitems
     * const transaksiitems = await prisma.transaksiitem.findMany()
     * 
     * // Get first 10 Transaksiitems
     * const transaksiitems = await prisma.transaksiitem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transaksiitemWithIdOnly = await prisma.transaksiitem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends transaksiitemFindManyArgs>(args?: SelectSubset<T, transaksiitemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Transaksiitem.
     * @param {transaksiitemCreateArgs} args - Arguments to create a Transaksiitem.
     * @example
     * // Create one Transaksiitem
     * const Transaksiitem = await prisma.transaksiitem.create({
     *   data: {
     *     // ... data to create a Transaksiitem
     *   }
     * })
     * 
     */
    create<T extends transaksiitemCreateArgs>(args: SelectSubset<T, transaksiitemCreateArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Transaksiitems.
     * @param {transaksiitemCreateManyArgs} args - Arguments to create many Transaksiitems.
     * @example
     * // Create many Transaksiitems
     * const transaksiitem = await prisma.transaksiitem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends transaksiitemCreateManyArgs>(args?: SelectSubset<T, transaksiitemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Transaksiitem.
     * @param {transaksiitemDeleteArgs} args - Arguments to delete one Transaksiitem.
     * @example
     * // Delete one Transaksiitem
     * const Transaksiitem = await prisma.transaksiitem.delete({
     *   where: {
     *     // ... filter to delete one Transaksiitem
     *   }
     * })
     * 
     */
    delete<T extends transaksiitemDeleteArgs>(args: SelectSubset<T, transaksiitemDeleteArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Transaksiitem.
     * @param {transaksiitemUpdateArgs} args - Arguments to update one Transaksiitem.
     * @example
     * // Update one Transaksiitem
     * const transaksiitem = await prisma.transaksiitem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends transaksiitemUpdateArgs>(args: SelectSubset<T, transaksiitemUpdateArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Transaksiitems.
     * @param {transaksiitemDeleteManyArgs} args - Arguments to filter Transaksiitems to delete.
     * @example
     * // Delete a few Transaksiitems
     * const { count } = await prisma.transaksiitem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends transaksiitemDeleteManyArgs>(args?: SelectSubset<T, transaksiitemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Transaksiitems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiitemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Transaksiitems
     * const transaksiitem = await prisma.transaksiitem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends transaksiitemUpdateManyArgs>(args: SelectSubset<T, transaksiitemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Transaksiitem.
     * @param {transaksiitemUpsertArgs} args - Arguments to update or create a Transaksiitem.
     * @example
     * // Update or create a Transaksiitem
     * const transaksiitem = await prisma.transaksiitem.upsert({
     *   create: {
     *     // ... data to create a Transaksiitem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Transaksiitem we want to update
     *   }
     * })
     */
    upsert<T extends transaksiitemUpsertArgs>(args: SelectSubset<T, transaksiitemUpsertArgs<ExtArgs>>): Prisma__transaksiitemClient<$Result.GetResult<Prisma.$transaksiitemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Transaksiitems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiitemCountArgs} args - Arguments to filter Transaksiitems to count.
     * @example
     * // Count the number of Transaksiitems
     * const count = await prisma.transaksiitem.count({
     *   where: {
     *     // ... the filter for the Transaksiitems we want to count
     *   }
     * })
    **/
    count<T extends transaksiitemCountArgs>(
      args?: Subset<T, transaksiitemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransaksiitemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Transaksiitem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransaksiitemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransaksiitemAggregateArgs>(args: Subset<T, TransaksiitemAggregateArgs>): Prisma.PrismaPromise<GetTransaksiitemAggregateType<T>>

    /**
     * Group by Transaksiitem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {transaksiitemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends transaksiitemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: transaksiitemGroupByArgs['orderBy'] }
        : { orderBy?: transaksiitemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, transaksiitemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransaksiitemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the transaksiitem model
   */
  readonly fields: transaksiitemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for transaksiitem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__transaksiitemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    produk<T extends produkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, produkDefaultArgs<ExtArgs>>): Prisma__produkClient<$Result.GetResult<Prisma.$produkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    transaksi<T extends transaksiDefaultArgs<ExtArgs> = {}>(args?: Subset<T, transaksiDefaultArgs<ExtArgs>>): Prisma__transaksiClient<$Result.GetResult<Prisma.$transaksiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the transaksiitem model
   */
  interface transaksiitemFieldRefs {
    readonly id: FieldRef<"transaksiitem", 'Int'>
    readonly transaksiId: FieldRef<"transaksiitem", 'Int'>
    readonly produkId: FieldRef<"transaksiitem", 'Int'>
    readonly jumlah: FieldRef<"transaksiitem", 'Int'>
    readonly subtotal: FieldRef<"transaksiitem", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * transaksiitem findUnique
   */
  export type transaksiitemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * Filter, which transaksiitem to fetch.
     */
    where: transaksiitemWhereUniqueInput
  }

  /**
   * transaksiitem findUniqueOrThrow
   */
  export type transaksiitemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * Filter, which transaksiitem to fetch.
     */
    where: transaksiitemWhereUniqueInput
  }

  /**
   * transaksiitem findFirst
   */
  export type transaksiitemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * Filter, which transaksiitem to fetch.
     */
    where?: transaksiitemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksiitems to fetch.
     */
    orderBy?: transaksiitemOrderByWithRelationInput | transaksiitemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for transaksiitems.
     */
    cursor?: transaksiitemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksiitems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksiitems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of transaksiitems.
     */
    distinct?: TransaksiitemScalarFieldEnum | TransaksiitemScalarFieldEnum[]
  }

  /**
   * transaksiitem findFirstOrThrow
   */
  export type transaksiitemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * Filter, which transaksiitem to fetch.
     */
    where?: transaksiitemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksiitems to fetch.
     */
    orderBy?: transaksiitemOrderByWithRelationInput | transaksiitemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for transaksiitems.
     */
    cursor?: transaksiitemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksiitems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksiitems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of transaksiitems.
     */
    distinct?: TransaksiitemScalarFieldEnum | TransaksiitemScalarFieldEnum[]
  }

  /**
   * transaksiitem findMany
   */
  export type transaksiitemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * Filter, which transaksiitems to fetch.
     */
    where?: transaksiitemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of transaksiitems to fetch.
     */
    orderBy?: transaksiitemOrderByWithRelationInput | transaksiitemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing transaksiitems.
     */
    cursor?: transaksiitemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` transaksiitems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` transaksiitems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of transaksiitems.
     */
    distinct?: TransaksiitemScalarFieldEnum | TransaksiitemScalarFieldEnum[]
  }

  /**
   * transaksiitem create
   */
  export type transaksiitemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * The data needed to create a transaksiitem.
     */
    data: XOR<transaksiitemCreateInput, transaksiitemUncheckedCreateInput>
  }

  /**
   * transaksiitem createMany
   */
  export type transaksiitemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many transaksiitems.
     */
    data: transaksiitemCreateManyInput | transaksiitemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * transaksiitem update
   */
  export type transaksiitemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * The data needed to update a transaksiitem.
     */
    data: XOR<transaksiitemUpdateInput, transaksiitemUncheckedUpdateInput>
    /**
     * Choose, which transaksiitem to update.
     */
    where: transaksiitemWhereUniqueInput
  }

  /**
   * transaksiitem updateMany
   */
  export type transaksiitemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update transaksiitems.
     */
    data: XOR<transaksiitemUpdateManyMutationInput, transaksiitemUncheckedUpdateManyInput>
    /**
     * Filter which transaksiitems to update
     */
    where?: transaksiitemWhereInput
    /**
     * Limit how many transaksiitems to update.
     */
    limit?: number
  }

  /**
   * transaksiitem upsert
   */
  export type transaksiitemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * The filter to search for the transaksiitem to update in case it exists.
     */
    where: transaksiitemWhereUniqueInput
    /**
     * In case the transaksiitem found by the `where` argument doesn't exist, create a new transaksiitem with this data.
     */
    create: XOR<transaksiitemCreateInput, transaksiitemUncheckedCreateInput>
    /**
     * In case the transaksiitem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<transaksiitemUpdateInput, transaksiitemUncheckedUpdateInput>
  }

  /**
   * transaksiitem delete
   */
  export type transaksiitemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
    /**
     * Filter which transaksiitem to delete.
     */
    where: transaksiitemWhereUniqueInput
  }

  /**
   * transaksiitem deleteMany
   */
  export type transaksiitemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which transaksiitems to delete
     */
    where?: transaksiitemWhereInput
    /**
     * Limit how many transaksiitems to delete.
     */
    limit?: number
  }

  /**
   * transaksiitem without action
   */
  export type transaksiitemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the transaksiitem
     */
    select?: transaksiitemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the transaksiitem
     */
    omit?: transaksiitemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: transaksiitemInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    email: 'email',
    password: 'password',
    role: 'role',
    createdAt: 'createdAt',
    pelangganId: 'pelangganId'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const PelangganScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    email: 'email',
    telepon: 'telepon',
    alamat: 'alamat',
    createdAt: 'createdAt'
  };

  export type PelangganScalarFieldEnum = (typeof PelangganScalarFieldEnum)[keyof typeof PelangganScalarFieldEnum]


  export const ProdukScalarFieldEnum: {
    id: 'id',
    nama: 'nama',
    rasa: 'rasa',
    harga: 'harga',
    stok: 'stok',
    deskripsi: 'deskripsi',
    gambar: 'gambar',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProdukScalarFieldEnum = (typeof ProdukScalarFieldEnum)[keyof typeof ProdukScalarFieldEnum]


  export const TransaksiScalarFieldEnum: {
    id: 'id',
    kodeTransaksi: 'kodeTransaksi',
    pelangganId: 'pelangganId',
    userId: 'userId',
    totalHarga: 'totalHarga',
    tanggal: 'tanggal',
    status: 'status'
  };

  export type TransaksiScalarFieldEnum = (typeof TransaksiScalarFieldEnum)[keyof typeof TransaksiScalarFieldEnum]


  export const TransaksiitemScalarFieldEnum: {
    id: 'id',
    transaksiId: 'transaksiId',
    produkId: 'produkId',
    jumlah: 'jumlah',
    subtotal: 'subtotal'
  };

  export type TransaksiitemScalarFieldEnum = (typeof TransaksiitemScalarFieldEnum)[keyof typeof TransaksiitemScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const userOrderByRelevanceFieldEnum: {
    nama: 'nama',
    email: 'email',
    password: 'password'
  };

  export type userOrderByRelevanceFieldEnum = (typeof userOrderByRelevanceFieldEnum)[keyof typeof userOrderByRelevanceFieldEnum]


  export const pelangganOrderByRelevanceFieldEnum: {
    nama: 'nama',
    email: 'email',
    telepon: 'telepon',
    alamat: 'alamat'
  };

  export type pelangganOrderByRelevanceFieldEnum = (typeof pelangganOrderByRelevanceFieldEnum)[keyof typeof pelangganOrderByRelevanceFieldEnum]


  export const produkOrderByRelevanceFieldEnum: {
    nama: 'nama',
    rasa: 'rasa',
    deskripsi: 'deskripsi',
    gambar: 'gambar'
  };

  export type produkOrderByRelevanceFieldEnum = (typeof produkOrderByRelevanceFieldEnum)[keyof typeof produkOrderByRelevanceFieldEnum]


  export const transaksiOrderByRelevanceFieldEnum: {
    kodeTransaksi: 'kodeTransaksi',
    status: 'status'
  };

  export type transaksiOrderByRelevanceFieldEnum = (typeof transaksiOrderByRelevanceFieldEnum)[keyof typeof transaksiOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type userWhereInput = {
    AND?: userWhereInput | userWhereInput[]
    OR?: userWhereInput[]
    NOT?: userWhereInput | userWhereInput[]
    id?: IntFilter<"user"> | number
    nama?: StringFilter<"user"> | string
    email?: StringFilter<"user"> | string
    password?: StringFilter<"user"> | string
    role?: EnumRoleFilter<"user"> | $Enums.Role
    createdAt?: DateTimeFilter<"user"> | Date | string
    pelangganId?: IntNullableFilter<"user"> | number | null
    pelanggan?: XOR<PelangganNullableScalarRelationFilter, pelangganWhereInput> | null
    transaksi?: TransaksiListRelationFilter
  }

  export type userOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    pelangganId?: SortOrderInput | SortOrder
    pelanggan?: pelangganOrderByWithRelationInput
    transaksi?: transaksiOrderByRelationAggregateInput
    _relevance?: userOrderByRelevanceInput
  }

  export type userWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    pelangganId?: number
    AND?: userWhereInput | userWhereInput[]
    OR?: userWhereInput[]
    NOT?: userWhereInput | userWhereInput[]
    nama?: StringFilter<"user"> | string
    password?: StringFilter<"user"> | string
    role?: EnumRoleFilter<"user"> | $Enums.Role
    createdAt?: DateTimeFilter<"user"> | Date | string
    pelanggan?: XOR<PelangganNullableScalarRelationFilter, pelangganWhereInput> | null
    transaksi?: TransaksiListRelationFilter
  }, "id" | "email" | "pelangganId">

  export type userOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    pelangganId?: SortOrderInput | SortOrder
    _count?: userCountOrderByAggregateInput
    _avg?: userAvgOrderByAggregateInput
    _max?: userMaxOrderByAggregateInput
    _min?: userMinOrderByAggregateInput
    _sum?: userSumOrderByAggregateInput
  }

  export type userScalarWhereWithAggregatesInput = {
    AND?: userScalarWhereWithAggregatesInput | userScalarWhereWithAggregatesInput[]
    OR?: userScalarWhereWithAggregatesInput[]
    NOT?: userScalarWhereWithAggregatesInput | userScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"user"> | number
    nama?: StringWithAggregatesFilter<"user"> | string
    email?: StringWithAggregatesFilter<"user"> | string
    password?: StringWithAggregatesFilter<"user"> | string
    role?: EnumRoleWithAggregatesFilter<"user"> | $Enums.Role
    createdAt?: DateTimeWithAggregatesFilter<"user"> | Date | string
    pelangganId?: IntNullableWithAggregatesFilter<"user"> | number | null
  }

  export type pelangganWhereInput = {
    AND?: pelangganWhereInput | pelangganWhereInput[]
    OR?: pelangganWhereInput[]
    NOT?: pelangganWhereInput | pelangganWhereInput[]
    id?: IntFilter<"pelanggan"> | number
    nama?: StringFilter<"pelanggan"> | string
    email?: StringFilter<"pelanggan"> | string
    telepon?: StringFilter<"pelanggan"> | string
    alamat?: StringFilter<"pelanggan"> | string
    createdAt?: DateTimeFilter<"pelanggan"> | Date | string
    transaksi?: TransaksiListRelationFilter
    user?: XOR<UserNullableScalarRelationFilter, userWhereInput> | null
  }

  export type pelangganOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    telepon?: SortOrder
    alamat?: SortOrder
    createdAt?: SortOrder
    transaksi?: transaksiOrderByRelationAggregateInput
    user?: userOrderByWithRelationInput
    _relevance?: pelangganOrderByRelevanceInput
  }

  export type pelangganWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: pelangganWhereInput | pelangganWhereInput[]
    OR?: pelangganWhereInput[]
    NOT?: pelangganWhereInput | pelangganWhereInput[]
    nama?: StringFilter<"pelanggan"> | string
    email?: StringFilter<"pelanggan"> | string
    telepon?: StringFilter<"pelanggan"> | string
    alamat?: StringFilter<"pelanggan"> | string
    createdAt?: DateTimeFilter<"pelanggan"> | Date | string
    transaksi?: TransaksiListRelationFilter
    user?: XOR<UserNullableScalarRelationFilter, userWhereInput> | null
  }, "id">

  export type pelangganOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    telepon?: SortOrder
    alamat?: SortOrder
    createdAt?: SortOrder
    _count?: pelangganCountOrderByAggregateInput
    _avg?: pelangganAvgOrderByAggregateInput
    _max?: pelangganMaxOrderByAggregateInput
    _min?: pelangganMinOrderByAggregateInput
    _sum?: pelangganSumOrderByAggregateInput
  }

  export type pelangganScalarWhereWithAggregatesInput = {
    AND?: pelangganScalarWhereWithAggregatesInput | pelangganScalarWhereWithAggregatesInput[]
    OR?: pelangganScalarWhereWithAggregatesInput[]
    NOT?: pelangganScalarWhereWithAggregatesInput | pelangganScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"pelanggan"> | number
    nama?: StringWithAggregatesFilter<"pelanggan"> | string
    email?: StringWithAggregatesFilter<"pelanggan"> | string
    telepon?: StringWithAggregatesFilter<"pelanggan"> | string
    alamat?: StringWithAggregatesFilter<"pelanggan"> | string
    createdAt?: DateTimeWithAggregatesFilter<"pelanggan"> | Date | string
  }

  export type produkWhereInput = {
    AND?: produkWhereInput | produkWhereInput[]
    OR?: produkWhereInput[]
    NOT?: produkWhereInput | produkWhereInput[]
    id?: IntFilter<"produk"> | number
    nama?: StringFilter<"produk"> | string
    rasa?: StringFilter<"produk"> | string
    harga?: IntFilter<"produk"> | number
    stok?: IntFilter<"produk"> | number
    deskripsi?: StringFilter<"produk"> | string
    gambar?: StringNullableFilter<"produk"> | string | null
    createdAt?: DateTimeFilter<"produk"> | Date | string
    updatedAt?: DateTimeFilter<"produk"> | Date | string
    transaksiitem?: TransaksiitemListRelationFilter
  }

  export type produkOrderByWithRelationInput = {
    id?: SortOrder
    nama?: SortOrder
    rasa?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
    deskripsi?: SortOrder
    gambar?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    transaksiitem?: transaksiitemOrderByRelationAggregateInput
    _relevance?: produkOrderByRelevanceInput
  }

  export type produkWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: produkWhereInput | produkWhereInput[]
    OR?: produkWhereInput[]
    NOT?: produkWhereInput | produkWhereInput[]
    nama?: StringFilter<"produk"> | string
    rasa?: StringFilter<"produk"> | string
    harga?: IntFilter<"produk"> | number
    stok?: IntFilter<"produk"> | number
    deskripsi?: StringFilter<"produk"> | string
    gambar?: StringNullableFilter<"produk"> | string | null
    createdAt?: DateTimeFilter<"produk"> | Date | string
    updatedAt?: DateTimeFilter<"produk"> | Date | string
    transaksiitem?: TransaksiitemListRelationFilter
  }, "id">

  export type produkOrderByWithAggregationInput = {
    id?: SortOrder
    nama?: SortOrder
    rasa?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
    deskripsi?: SortOrder
    gambar?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: produkCountOrderByAggregateInput
    _avg?: produkAvgOrderByAggregateInput
    _max?: produkMaxOrderByAggregateInput
    _min?: produkMinOrderByAggregateInput
    _sum?: produkSumOrderByAggregateInput
  }

  export type produkScalarWhereWithAggregatesInput = {
    AND?: produkScalarWhereWithAggregatesInput | produkScalarWhereWithAggregatesInput[]
    OR?: produkScalarWhereWithAggregatesInput[]
    NOT?: produkScalarWhereWithAggregatesInput | produkScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"produk"> | number
    nama?: StringWithAggregatesFilter<"produk"> | string
    rasa?: StringWithAggregatesFilter<"produk"> | string
    harga?: IntWithAggregatesFilter<"produk"> | number
    stok?: IntWithAggregatesFilter<"produk"> | number
    deskripsi?: StringWithAggregatesFilter<"produk"> | string
    gambar?: StringNullableWithAggregatesFilter<"produk"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"produk"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"produk"> | Date | string
  }

  export type transaksiWhereInput = {
    AND?: transaksiWhereInput | transaksiWhereInput[]
    OR?: transaksiWhereInput[]
    NOT?: transaksiWhereInput | transaksiWhereInput[]
    id?: IntFilter<"transaksi"> | number
    kodeTransaksi?: StringFilter<"transaksi"> | string
    pelangganId?: IntFilter<"transaksi"> | number
    userId?: IntNullableFilter<"transaksi"> | number | null
    totalHarga?: IntFilter<"transaksi"> | number
    tanggal?: DateTimeFilter<"transaksi"> | Date | string
    status?: StringFilter<"transaksi"> | string
    pelanggan?: XOR<PelangganScalarRelationFilter, pelangganWhereInput>
    user?: XOR<UserNullableScalarRelationFilter, userWhereInput> | null
    transaksiitem?: TransaksiitemListRelationFilter
  }

  export type transaksiOrderByWithRelationInput = {
    id?: SortOrder
    kodeTransaksi?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrderInput | SortOrder
    totalHarga?: SortOrder
    tanggal?: SortOrder
    status?: SortOrder
    pelanggan?: pelangganOrderByWithRelationInput
    user?: userOrderByWithRelationInput
    transaksiitem?: transaksiitemOrderByRelationAggregateInput
    _relevance?: transaksiOrderByRelevanceInput
  }

  export type transaksiWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: transaksiWhereInput | transaksiWhereInput[]
    OR?: transaksiWhereInput[]
    NOT?: transaksiWhereInput | transaksiWhereInput[]
    kodeTransaksi?: StringFilter<"transaksi"> | string
    pelangganId?: IntFilter<"transaksi"> | number
    userId?: IntNullableFilter<"transaksi"> | number | null
    totalHarga?: IntFilter<"transaksi"> | number
    tanggal?: DateTimeFilter<"transaksi"> | Date | string
    status?: StringFilter<"transaksi"> | string
    pelanggan?: XOR<PelangganScalarRelationFilter, pelangganWhereInput>
    user?: XOR<UserNullableScalarRelationFilter, userWhereInput> | null
    transaksiitem?: TransaksiitemListRelationFilter
  }, "id">

  export type transaksiOrderByWithAggregationInput = {
    id?: SortOrder
    kodeTransaksi?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrderInput | SortOrder
    totalHarga?: SortOrder
    tanggal?: SortOrder
    status?: SortOrder
    _count?: transaksiCountOrderByAggregateInput
    _avg?: transaksiAvgOrderByAggregateInput
    _max?: transaksiMaxOrderByAggregateInput
    _min?: transaksiMinOrderByAggregateInput
    _sum?: transaksiSumOrderByAggregateInput
  }

  export type transaksiScalarWhereWithAggregatesInput = {
    AND?: transaksiScalarWhereWithAggregatesInput | transaksiScalarWhereWithAggregatesInput[]
    OR?: transaksiScalarWhereWithAggregatesInput[]
    NOT?: transaksiScalarWhereWithAggregatesInput | transaksiScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"transaksi"> | number
    kodeTransaksi?: StringWithAggregatesFilter<"transaksi"> | string
    pelangganId?: IntWithAggregatesFilter<"transaksi"> | number
    userId?: IntNullableWithAggregatesFilter<"transaksi"> | number | null
    totalHarga?: IntWithAggregatesFilter<"transaksi"> | number
    tanggal?: DateTimeWithAggregatesFilter<"transaksi"> | Date | string
    status?: StringWithAggregatesFilter<"transaksi"> | string
  }

  export type transaksiitemWhereInput = {
    AND?: transaksiitemWhereInput | transaksiitemWhereInput[]
    OR?: transaksiitemWhereInput[]
    NOT?: transaksiitemWhereInput | transaksiitemWhereInput[]
    id?: IntFilter<"transaksiitem"> | number
    transaksiId?: IntFilter<"transaksiitem"> | number
    produkId?: IntFilter<"transaksiitem"> | number
    jumlah?: IntFilter<"transaksiitem"> | number
    subtotal?: IntFilter<"transaksiitem"> | number
    produk?: XOR<ProdukScalarRelationFilter, produkWhereInput>
    transaksi?: XOR<TransaksiScalarRelationFilter, transaksiWhereInput>
  }

  export type transaksiitemOrderByWithRelationInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
    produk?: produkOrderByWithRelationInput
    transaksi?: transaksiOrderByWithRelationInput
  }

  export type transaksiitemWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: transaksiitemWhereInput | transaksiitemWhereInput[]
    OR?: transaksiitemWhereInput[]
    NOT?: transaksiitemWhereInput | transaksiitemWhereInput[]
    transaksiId?: IntFilter<"transaksiitem"> | number
    produkId?: IntFilter<"transaksiitem"> | number
    jumlah?: IntFilter<"transaksiitem"> | number
    subtotal?: IntFilter<"transaksiitem"> | number
    produk?: XOR<ProdukScalarRelationFilter, produkWhereInput>
    transaksi?: XOR<TransaksiScalarRelationFilter, transaksiWhereInput>
  }, "id">

  export type transaksiitemOrderByWithAggregationInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
    _count?: transaksiitemCountOrderByAggregateInput
    _avg?: transaksiitemAvgOrderByAggregateInput
    _max?: transaksiitemMaxOrderByAggregateInput
    _min?: transaksiitemMinOrderByAggregateInput
    _sum?: transaksiitemSumOrderByAggregateInput
  }

  export type transaksiitemScalarWhereWithAggregatesInput = {
    AND?: transaksiitemScalarWhereWithAggregatesInput | transaksiitemScalarWhereWithAggregatesInput[]
    OR?: transaksiitemScalarWhereWithAggregatesInput[]
    NOT?: transaksiitemScalarWhereWithAggregatesInput | transaksiitemScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"transaksiitem"> | number
    transaksiId?: IntWithAggregatesFilter<"transaksiitem"> | number
    produkId?: IntWithAggregatesFilter<"transaksiitem"> | number
    jumlah?: IntWithAggregatesFilter<"transaksiitem"> | number
    subtotal?: IntWithAggregatesFilter<"transaksiitem"> | number
  }

  export type userCreateInput = {
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    pelanggan?: pelangganCreateNestedOneWithoutUserInput
    transaksi?: transaksiCreateNestedManyWithoutUserInput
  }

  export type userUncheckedCreateInput = {
    id?: number
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    pelangganId?: number | null
    transaksi?: transaksiUncheckedCreateNestedManyWithoutUserInput
  }

  export type userUpdateInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pelanggan?: pelangganUpdateOneWithoutUserNestedInput
    transaksi?: transaksiUpdateManyWithoutUserNestedInput
  }

  export type userUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pelangganId?: NullableIntFieldUpdateOperationsInput | number | null
    transaksi?: transaksiUncheckedUpdateManyWithoutUserNestedInput
  }

  export type userCreateManyInput = {
    id?: number
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    pelangganId?: number | null
  }

  export type userUpdateManyMutationInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type userUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pelangganId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type pelangganCreateInput = {
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
    transaksi?: transaksiCreateNestedManyWithoutPelangganInput
    user?: userCreateNestedOneWithoutPelangganInput
  }

  export type pelangganUncheckedCreateInput = {
    id?: number
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
    transaksi?: transaksiUncheckedCreateNestedManyWithoutPelangganInput
    user?: userUncheckedCreateNestedOneWithoutPelangganInput
  }

  export type pelangganUpdateInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksi?: transaksiUpdateManyWithoutPelangganNestedInput
    user?: userUpdateOneWithoutPelangganNestedInput
  }

  export type pelangganUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksi?: transaksiUncheckedUpdateManyWithoutPelangganNestedInput
    user?: userUncheckedUpdateOneWithoutPelangganNestedInput
  }

  export type pelangganCreateManyInput = {
    id?: number
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
  }

  export type pelangganUpdateManyMutationInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type pelangganUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type produkCreateInput = {
    nama: string
    rasa: string
    harga: number
    stok: number
    deskripsi: string
    gambar?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    transaksiitem?: transaksiitemCreateNestedManyWithoutProdukInput
  }

  export type produkUncheckedCreateInput = {
    id?: number
    nama: string
    rasa: string
    harga: number
    stok: number
    deskripsi: string
    gambar?: string | null
    createdAt: Date | string
    updatedAt: Date | string
    transaksiitem?: transaksiitemUncheckedCreateNestedManyWithoutProdukInput
  }

  export type produkUpdateInput = {
    nama?: StringFieldUpdateOperationsInput | string
    rasa?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    stok?: IntFieldUpdateOperationsInput | number
    deskripsi?: StringFieldUpdateOperationsInput | string
    gambar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksiitem?: transaksiitemUpdateManyWithoutProdukNestedInput
  }

  export type produkUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    rasa?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    stok?: IntFieldUpdateOperationsInput | number
    deskripsi?: StringFieldUpdateOperationsInput | string
    gambar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksiitem?: transaksiitemUncheckedUpdateManyWithoutProdukNestedInput
  }

  export type produkCreateManyInput = {
    id?: number
    nama: string
    rasa: string
    harga: number
    stok: number
    deskripsi: string
    gambar?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type produkUpdateManyMutationInput = {
    nama?: StringFieldUpdateOperationsInput | string
    rasa?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    stok?: IntFieldUpdateOperationsInput | number
    deskripsi?: StringFieldUpdateOperationsInput | string
    gambar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type produkUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    rasa?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    stok?: IntFieldUpdateOperationsInput | number
    deskripsi?: StringFieldUpdateOperationsInput | string
    gambar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type transaksiCreateInput = {
    kodeTransaksi: string
    totalHarga: number
    tanggal: Date | string
    status: string
    pelanggan: pelangganCreateNestedOneWithoutTransaksiInput
    user?: userCreateNestedOneWithoutTransaksiInput
    transaksiitem?: transaksiitemCreateNestedManyWithoutTransaksiInput
  }

  export type transaksiUncheckedCreateInput = {
    id?: number
    kodeTransaksi: string
    pelangganId: number
    userId?: number | null
    totalHarga: number
    tanggal: Date | string
    status: string
    transaksiitem?: transaksiitemUncheckedCreateNestedManyWithoutTransaksiInput
  }

  export type transaksiUpdateInput = {
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    pelanggan?: pelangganUpdateOneRequiredWithoutTransaksiNestedInput
    user?: userUpdateOneWithoutTransaksiNestedInput
    transaksiitem?: transaksiitemUpdateManyWithoutTransaksiNestedInput
  }

  export type transaksiUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    pelangganId?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    transaksiitem?: transaksiitemUncheckedUpdateManyWithoutTransaksiNestedInput
  }

  export type transaksiCreateManyInput = {
    id?: number
    kodeTransaksi: string
    pelangganId: number
    userId?: number | null
    totalHarga: number
    tanggal: Date | string
    status: string
  }

  export type transaksiUpdateManyMutationInput = {
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type transaksiUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    pelangganId?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type transaksiitemCreateInput = {
    jumlah: number
    subtotal: number
    produk: produkCreateNestedOneWithoutTransaksiitemInput
    transaksi: transaksiCreateNestedOneWithoutTransaksiitemInput
  }

  export type transaksiitemUncheckedCreateInput = {
    id?: number
    transaksiId: number
    produkId: number
    jumlah: number
    subtotal: number
  }

  export type transaksiitemUpdateInput = {
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
    produk?: produkUpdateOneRequiredWithoutTransaksiitemNestedInput
    transaksi?: transaksiUpdateOneRequiredWithoutTransaksiitemNestedInput
  }

  export type transaksiitemUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    transaksiId?: IntFieldUpdateOperationsInput | number
    produkId?: IntFieldUpdateOperationsInput | number
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }

  export type transaksiitemCreateManyInput = {
    id?: number
    transaksiId: number
    produkId: number
    jumlah: number
    subtotal: number
  }

  export type transaksiitemUpdateManyMutationInput = {
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }

  export type transaksiitemUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    transaksiId?: IntFieldUpdateOperationsInput | number
    produkId?: IntFieldUpdateOperationsInput | number
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type PelangganNullableScalarRelationFilter = {
    is?: pelangganWhereInput | null
    isNot?: pelangganWhereInput | null
  }

  export type TransaksiListRelationFilter = {
    every?: transaksiWhereInput
    some?: transaksiWhereInput
    none?: transaksiWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type transaksiOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type userOrderByRelevanceInput = {
    fields: userOrderByRelevanceFieldEnum | userOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type userCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    pelangganId?: SortOrder
  }

  export type userAvgOrderByAggregateInput = {
    id?: SortOrder
    pelangganId?: SortOrder
  }

  export type userMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    pelangganId?: SortOrder
  }

  export type userMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    pelangganId?: SortOrder
  }

  export type userSumOrderByAggregateInput = {
    id?: SortOrder
    pelangganId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type UserNullableScalarRelationFilter = {
    is?: userWhereInput | null
    isNot?: userWhereInput | null
  }

  export type pelangganOrderByRelevanceInput = {
    fields: pelangganOrderByRelevanceFieldEnum | pelangganOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type pelangganCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    telepon?: SortOrder
    alamat?: SortOrder
    createdAt?: SortOrder
  }

  export type pelangganAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type pelangganMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    telepon?: SortOrder
    alamat?: SortOrder
    createdAt?: SortOrder
  }

  export type pelangganMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    email?: SortOrder
    telepon?: SortOrder
    alamat?: SortOrder
    createdAt?: SortOrder
  }

  export type pelangganSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type TransaksiitemListRelationFilter = {
    every?: transaksiitemWhereInput
    some?: transaksiitemWhereInput
    none?: transaksiitemWhereInput
  }

  export type transaksiitemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type produkOrderByRelevanceInput = {
    fields: produkOrderByRelevanceFieldEnum | produkOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type produkCountOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    rasa?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
    deskripsi?: SortOrder
    gambar?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type produkAvgOrderByAggregateInput = {
    id?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
  }

  export type produkMaxOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    rasa?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
    deskripsi?: SortOrder
    gambar?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type produkMinOrderByAggregateInput = {
    id?: SortOrder
    nama?: SortOrder
    rasa?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
    deskripsi?: SortOrder
    gambar?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type produkSumOrderByAggregateInput = {
    id?: SortOrder
    harga?: SortOrder
    stok?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type PelangganScalarRelationFilter = {
    is?: pelangganWhereInput
    isNot?: pelangganWhereInput
  }

  export type transaksiOrderByRelevanceInput = {
    fields: transaksiOrderByRelevanceFieldEnum | transaksiOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type transaksiCountOrderByAggregateInput = {
    id?: SortOrder
    kodeTransaksi?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrder
    totalHarga?: SortOrder
    tanggal?: SortOrder
    status?: SortOrder
  }

  export type transaksiAvgOrderByAggregateInput = {
    id?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrder
    totalHarga?: SortOrder
  }

  export type transaksiMaxOrderByAggregateInput = {
    id?: SortOrder
    kodeTransaksi?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrder
    totalHarga?: SortOrder
    tanggal?: SortOrder
    status?: SortOrder
  }

  export type transaksiMinOrderByAggregateInput = {
    id?: SortOrder
    kodeTransaksi?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrder
    totalHarga?: SortOrder
    tanggal?: SortOrder
    status?: SortOrder
  }

  export type transaksiSumOrderByAggregateInput = {
    id?: SortOrder
    pelangganId?: SortOrder
    userId?: SortOrder
    totalHarga?: SortOrder
  }

  export type ProdukScalarRelationFilter = {
    is?: produkWhereInput
    isNot?: produkWhereInput
  }

  export type TransaksiScalarRelationFilter = {
    is?: transaksiWhereInput
    isNot?: transaksiWhereInput
  }

  export type transaksiitemCountOrderByAggregateInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
  }

  export type transaksiitemAvgOrderByAggregateInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
  }

  export type transaksiitemMaxOrderByAggregateInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
  }

  export type transaksiitemMinOrderByAggregateInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
  }

  export type transaksiitemSumOrderByAggregateInput = {
    id?: SortOrder
    transaksiId?: SortOrder
    produkId?: SortOrder
    jumlah?: SortOrder
    subtotal?: SortOrder
  }

  export type pelangganCreateNestedOneWithoutUserInput = {
    create?: XOR<pelangganCreateWithoutUserInput, pelangganUncheckedCreateWithoutUserInput>
    connectOrCreate?: pelangganCreateOrConnectWithoutUserInput
    connect?: pelangganWhereUniqueInput
  }

  export type transaksiCreateNestedManyWithoutUserInput = {
    create?: XOR<transaksiCreateWithoutUserInput, transaksiUncheckedCreateWithoutUserInput> | transaksiCreateWithoutUserInput[] | transaksiUncheckedCreateWithoutUserInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutUserInput | transaksiCreateOrConnectWithoutUserInput[]
    createMany?: transaksiCreateManyUserInputEnvelope
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
  }

  export type transaksiUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<transaksiCreateWithoutUserInput, transaksiUncheckedCreateWithoutUserInput> | transaksiCreateWithoutUserInput[] | transaksiUncheckedCreateWithoutUserInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutUserInput | transaksiCreateOrConnectWithoutUserInput[]
    createMany?: transaksiCreateManyUserInputEnvelope
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type pelangganUpdateOneWithoutUserNestedInput = {
    create?: XOR<pelangganCreateWithoutUserInput, pelangganUncheckedCreateWithoutUserInput>
    connectOrCreate?: pelangganCreateOrConnectWithoutUserInput
    upsert?: pelangganUpsertWithoutUserInput
    disconnect?: pelangganWhereInput | boolean
    delete?: pelangganWhereInput | boolean
    connect?: pelangganWhereUniqueInput
    update?: XOR<XOR<pelangganUpdateToOneWithWhereWithoutUserInput, pelangganUpdateWithoutUserInput>, pelangganUncheckedUpdateWithoutUserInput>
  }

  export type transaksiUpdateManyWithoutUserNestedInput = {
    create?: XOR<transaksiCreateWithoutUserInput, transaksiUncheckedCreateWithoutUserInput> | transaksiCreateWithoutUserInput[] | transaksiUncheckedCreateWithoutUserInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutUserInput | transaksiCreateOrConnectWithoutUserInput[]
    upsert?: transaksiUpsertWithWhereUniqueWithoutUserInput | transaksiUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: transaksiCreateManyUserInputEnvelope
    set?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    disconnect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    delete?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    update?: transaksiUpdateWithWhereUniqueWithoutUserInput | transaksiUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: transaksiUpdateManyWithWhereWithoutUserInput | transaksiUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: transaksiScalarWhereInput | transaksiScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type transaksiUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<transaksiCreateWithoutUserInput, transaksiUncheckedCreateWithoutUserInput> | transaksiCreateWithoutUserInput[] | transaksiUncheckedCreateWithoutUserInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutUserInput | transaksiCreateOrConnectWithoutUserInput[]
    upsert?: transaksiUpsertWithWhereUniqueWithoutUserInput | transaksiUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: transaksiCreateManyUserInputEnvelope
    set?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    disconnect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    delete?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    update?: transaksiUpdateWithWhereUniqueWithoutUserInput | transaksiUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: transaksiUpdateManyWithWhereWithoutUserInput | transaksiUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: transaksiScalarWhereInput | transaksiScalarWhereInput[]
  }

  export type transaksiCreateNestedManyWithoutPelangganInput = {
    create?: XOR<transaksiCreateWithoutPelangganInput, transaksiUncheckedCreateWithoutPelangganInput> | transaksiCreateWithoutPelangganInput[] | transaksiUncheckedCreateWithoutPelangganInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutPelangganInput | transaksiCreateOrConnectWithoutPelangganInput[]
    createMany?: transaksiCreateManyPelangganInputEnvelope
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
  }

  export type userCreateNestedOneWithoutPelangganInput = {
    create?: XOR<userCreateWithoutPelangganInput, userUncheckedCreateWithoutPelangganInput>
    connectOrCreate?: userCreateOrConnectWithoutPelangganInput
    connect?: userWhereUniqueInput
  }

  export type transaksiUncheckedCreateNestedManyWithoutPelangganInput = {
    create?: XOR<transaksiCreateWithoutPelangganInput, transaksiUncheckedCreateWithoutPelangganInput> | transaksiCreateWithoutPelangganInput[] | transaksiUncheckedCreateWithoutPelangganInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutPelangganInput | transaksiCreateOrConnectWithoutPelangganInput[]
    createMany?: transaksiCreateManyPelangganInputEnvelope
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
  }

  export type userUncheckedCreateNestedOneWithoutPelangganInput = {
    create?: XOR<userCreateWithoutPelangganInput, userUncheckedCreateWithoutPelangganInput>
    connectOrCreate?: userCreateOrConnectWithoutPelangganInput
    connect?: userWhereUniqueInput
  }

  export type transaksiUpdateManyWithoutPelangganNestedInput = {
    create?: XOR<transaksiCreateWithoutPelangganInput, transaksiUncheckedCreateWithoutPelangganInput> | transaksiCreateWithoutPelangganInput[] | transaksiUncheckedCreateWithoutPelangganInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutPelangganInput | transaksiCreateOrConnectWithoutPelangganInput[]
    upsert?: transaksiUpsertWithWhereUniqueWithoutPelangganInput | transaksiUpsertWithWhereUniqueWithoutPelangganInput[]
    createMany?: transaksiCreateManyPelangganInputEnvelope
    set?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    disconnect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    delete?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    update?: transaksiUpdateWithWhereUniqueWithoutPelangganInput | transaksiUpdateWithWhereUniqueWithoutPelangganInput[]
    updateMany?: transaksiUpdateManyWithWhereWithoutPelangganInput | transaksiUpdateManyWithWhereWithoutPelangganInput[]
    deleteMany?: transaksiScalarWhereInput | transaksiScalarWhereInput[]
  }

  export type userUpdateOneWithoutPelangganNestedInput = {
    create?: XOR<userCreateWithoutPelangganInput, userUncheckedCreateWithoutPelangganInput>
    connectOrCreate?: userCreateOrConnectWithoutPelangganInput
    upsert?: userUpsertWithoutPelangganInput
    disconnect?: userWhereInput | boolean
    delete?: userWhereInput | boolean
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutPelangganInput, userUpdateWithoutPelangganInput>, userUncheckedUpdateWithoutPelangganInput>
  }

  export type transaksiUncheckedUpdateManyWithoutPelangganNestedInput = {
    create?: XOR<transaksiCreateWithoutPelangganInput, transaksiUncheckedCreateWithoutPelangganInput> | transaksiCreateWithoutPelangganInput[] | transaksiUncheckedCreateWithoutPelangganInput[]
    connectOrCreate?: transaksiCreateOrConnectWithoutPelangganInput | transaksiCreateOrConnectWithoutPelangganInput[]
    upsert?: transaksiUpsertWithWhereUniqueWithoutPelangganInput | transaksiUpsertWithWhereUniqueWithoutPelangganInput[]
    createMany?: transaksiCreateManyPelangganInputEnvelope
    set?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    disconnect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    delete?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    connect?: transaksiWhereUniqueInput | transaksiWhereUniqueInput[]
    update?: transaksiUpdateWithWhereUniqueWithoutPelangganInput | transaksiUpdateWithWhereUniqueWithoutPelangganInput[]
    updateMany?: transaksiUpdateManyWithWhereWithoutPelangganInput | transaksiUpdateManyWithWhereWithoutPelangganInput[]
    deleteMany?: transaksiScalarWhereInput | transaksiScalarWhereInput[]
  }

  export type userUncheckedUpdateOneWithoutPelangganNestedInput = {
    create?: XOR<userCreateWithoutPelangganInput, userUncheckedCreateWithoutPelangganInput>
    connectOrCreate?: userCreateOrConnectWithoutPelangganInput
    upsert?: userUpsertWithoutPelangganInput
    disconnect?: userWhereInput | boolean
    delete?: userWhereInput | boolean
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutPelangganInput, userUpdateWithoutPelangganInput>, userUncheckedUpdateWithoutPelangganInput>
  }

  export type transaksiitemCreateNestedManyWithoutProdukInput = {
    create?: XOR<transaksiitemCreateWithoutProdukInput, transaksiitemUncheckedCreateWithoutProdukInput> | transaksiitemCreateWithoutProdukInput[] | transaksiitemUncheckedCreateWithoutProdukInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutProdukInput | transaksiitemCreateOrConnectWithoutProdukInput[]
    createMany?: transaksiitemCreateManyProdukInputEnvelope
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
  }

  export type transaksiitemUncheckedCreateNestedManyWithoutProdukInput = {
    create?: XOR<transaksiitemCreateWithoutProdukInput, transaksiitemUncheckedCreateWithoutProdukInput> | transaksiitemCreateWithoutProdukInput[] | transaksiitemUncheckedCreateWithoutProdukInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutProdukInput | transaksiitemCreateOrConnectWithoutProdukInput[]
    createMany?: transaksiitemCreateManyProdukInputEnvelope
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type transaksiitemUpdateManyWithoutProdukNestedInput = {
    create?: XOR<transaksiitemCreateWithoutProdukInput, transaksiitemUncheckedCreateWithoutProdukInput> | transaksiitemCreateWithoutProdukInput[] | transaksiitemUncheckedCreateWithoutProdukInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutProdukInput | transaksiitemCreateOrConnectWithoutProdukInput[]
    upsert?: transaksiitemUpsertWithWhereUniqueWithoutProdukInput | transaksiitemUpsertWithWhereUniqueWithoutProdukInput[]
    createMany?: transaksiitemCreateManyProdukInputEnvelope
    set?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    disconnect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    delete?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    update?: transaksiitemUpdateWithWhereUniqueWithoutProdukInput | transaksiitemUpdateWithWhereUniqueWithoutProdukInput[]
    updateMany?: transaksiitemUpdateManyWithWhereWithoutProdukInput | transaksiitemUpdateManyWithWhereWithoutProdukInput[]
    deleteMany?: transaksiitemScalarWhereInput | transaksiitemScalarWhereInput[]
  }

  export type transaksiitemUncheckedUpdateManyWithoutProdukNestedInput = {
    create?: XOR<transaksiitemCreateWithoutProdukInput, transaksiitemUncheckedCreateWithoutProdukInput> | transaksiitemCreateWithoutProdukInput[] | transaksiitemUncheckedCreateWithoutProdukInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutProdukInput | transaksiitemCreateOrConnectWithoutProdukInput[]
    upsert?: transaksiitemUpsertWithWhereUniqueWithoutProdukInput | transaksiitemUpsertWithWhereUniqueWithoutProdukInput[]
    createMany?: transaksiitemCreateManyProdukInputEnvelope
    set?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    disconnect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    delete?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    update?: transaksiitemUpdateWithWhereUniqueWithoutProdukInput | transaksiitemUpdateWithWhereUniqueWithoutProdukInput[]
    updateMany?: transaksiitemUpdateManyWithWhereWithoutProdukInput | transaksiitemUpdateManyWithWhereWithoutProdukInput[]
    deleteMany?: transaksiitemScalarWhereInput | transaksiitemScalarWhereInput[]
  }

  export type pelangganCreateNestedOneWithoutTransaksiInput = {
    create?: XOR<pelangganCreateWithoutTransaksiInput, pelangganUncheckedCreateWithoutTransaksiInput>
    connectOrCreate?: pelangganCreateOrConnectWithoutTransaksiInput
    connect?: pelangganWhereUniqueInput
  }

  export type userCreateNestedOneWithoutTransaksiInput = {
    create?: XOR<userCreateWithoutTransaksiInput, userUncheckedCreateWithoutTransaksiInput>
    connectOrCreate?: userCreateOrConnectWithoutTransaksiInput
    connect?: userWhereUniqueInput
  }

  export type transaksiitemCreateNestedManyWithoutTransaksiInput = {
    create?: XOR<transaksiitemCreateWithoutTransaksiInput, transaksiitemUncheckedCreateWithoutTransaksiInput> | transaksiitemCreateWithoutTransaksiInput[] | transaksiitemUncheckedCreateWithoutTransaksiInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutTransaksiInput | transaksiitemCreateOrConnectWithoutTransaksiInput[]
    createMany?: transaksiitemCreateManyTransaksiInputEnvelope
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
  }

  export type transaksiitemUncheckedCreateNestedManyWithoutTransaksiInput = {
    create?: XOR<transaksiitemCreateWithoutTransaksiInput, transaksiitemUncheckedCreateWithoutTransaksiInput> | transaksiitemCreateWithoutTransaksiInput[] | transaksiitemUncheckedCreateWithoutTransaksiInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutTransaksiInput | transaksiitemCreateOrConnectWithoutTransaksiInput[]
    createMany?: transaksiitemCreateManyTransaksiInputEnvelope
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
  }

  export type pelangganUpdateOneRequiredWithoutTransaksiNestedInput = {
    create?: XOR<pelangganCreateWithoutTransaksiInput, pelangganUncheckedCreateWithoutTransaksiInput>
    connectOrCreate?: pelangganCreateOrConnectWithoutTransaksiInput
    upsert?: pelangganUpsertWithoutTransaksiInput
    connect?: pelangganWhereUniqueInput
    update?: XOR<XOR<pelangganUpdateToOneWithWhereWithoutTransaksiInput, pelangganUpdateWithoutTransaksiInput>, pelangganUncheckedUpdateWithoutTransaksiInput>
  }

  export type userUpdateOneWithoutTransaksiNestedInput = {
    create?: XOR<userCreateWithoutTransaksiInput, userUncheckedCreateWithoutTransaksiInput>
    connectOrCreate?: userCreateOrConnectWithoutTransaksiInput
    upsert?: userUpsertWithoutTransaksiInput
    disconnect?: userWhereInput | boolean
    delete?: userWhereInput | boolean
    connect?: userWhereUniqueInput
    update?: XOR<XOR<userUpdateToOneWithWhereWithoutTransaksiInput, userUpdateWithoutTransaksiInput>, userUncheckedUpdateWithoutTransaksiInput>
  }

  export type transaksiitemUpdateManyWithoutTransaksiNestedInput = {
    create?: XOR<transaksiitemCreateWithoutTransaksiInput, transaksiitemUncheckedCreateWithoutTransaksiInput> | transaksiitemCreateWithoutTransaksiInput[] | transaksiitemUncheckedCreateWithoutTransaksiInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutTransaksiInput | transaksiitemCreateOrConnectWithoutTransaksiInput[]
    upsert?: transaksiitemUpsertWithWhereUniqueWithoutTransaksiInput | transaksiitemUpsertWithWhereUniqueWithoutTransaksiInput[]
    createMany?: transaksiitemCreateManyTransaksiInputEnvelope
    set?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    disconnect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    delete?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    update?: transaksiitemUpdateWithWhereUniqueWithoutTransaksiInput | transaksiitemUpdateWithWhereUniqueWithoutTransaksiInput[]
    updateMany?: transaksiitemUpdateManyWithWhereWithoutTransaksiInput | transaksiitemUpdateManyWithWhereWithoutTransaksiInput[]
    deleteMany?: transaksiitemScalarWhereInput | transaksiitemScalarWhereInput[]
  }

  export type transaksiitemUncheckedUpdateManyWithoutTransaksiNestedInput = {
    create?: XOR<transaksiitemCreateWithoutTransaksiInput, transaksiitemUncheckedCreateWithoutTransaksiInput> | transaksiitemCreateWithoutTransaksiInput[] | transaksiitemUncheckedCreateWithoutTransaksiInput[]
    connectOrCreate?: transaksiitemCreateOrConnectWithoutTransaksiInput | transaksiitemCreateOrConnectWithoutTransaksiInput[]
    upsert?: transaksiitemUpsertWithWhereUniqueWithoutTransaksiInput | transaksiitemUpsertWithWhereUniqueWithoutTransaksiInput[]
    createMany?: transaksiitemCreateManyTransaksiInputEnvelope
    set?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    disconnect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    delete?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    connect?: transaksiitemWhereUniqueInput | transaksiitemWhereUniqueInput[]
    update?: transaksiitemUpdateWithWhereUniqueWithoutTransaksiInput | transaksiitemUpdateWithWhereUniqueWithoutTransaksiInput[]
    updateMany?: transaksiitemUpdateManyWithWhereWithoutTransaksiInput | transaksiitemUpdateManyWithWhereWithoutTransaksiInput[]
    deleteMany?: transaksiitemScalarWhereInput | transaksiitemScalarWhereInput[]
  }

  export type produkCreateNestedOneWithoutTransaksiitemInput = {
    create?: XOR<produkCreateWithoutTransaksiitemInput, produkUncheckedCreateWithoutTransaksiitemInput>
    connectOrCreate?: produkCreateOrConnectWithoutTransaksiitemInput
    connect?: produkWhereUniqueInput
  }

  export type transaksiCreateNestedOneWithoutTransaksiitemInput = {
    create?: XOR<transaksiCreateWithoutTransaksiitemInput, transaksiUncheckedCreateWithoutTransaksiitemInput>
    connectOrCreate?: transaksiCreateOrConnectWithoutTransaksiitemInput
    connect?: transaksiWhereUniqueInput
  }

  export type produkUpdateOneRequiredWithoutTransaksiitemNestedInput = {
    create?: XOR<produkCreateWithoutTransaksiitemInput, produkUncheckedCreateWithoutTransaksiitemInput>
    connectOrCreate?: produkCreateOrConnectWithoutTransaksiitemInput
    upsert?: produkUpsertWithoutTransaksiitemInput
    connect?: produkWhereUniqueInput
    update?: XOR<XOR<produkUpdateToOneWithWhereWithoutTransaksiitemInput, produkUpdateWithoutTransaksiitemInput>, produkUncheckedUpdateWithoutTransaksiitemInput>
  }

  export type transaksiUpdateOneRequiredWithoutTransaksiitemNestedInput = {
    create?: XOR<transaksiCreateWithoutTransaksiitemInput, transaksiUncheckedCreateWithoutTransaksiitemInput>
    connectOrCreate?: transaksiCreateOrConnectWithoutTransaksiitemInput
    upsert?: transaksiUpsertWithoutTransaksiitemInput
    connect?: transaksiWhereUniqueInput
    update?: XOR<XOR<transaksiUpdateToOneWithWhereWithoutTransaksiitemInput, transaksiUpdateWithoutTransaksiitemInput>, transaksiUncheckedUpdateWithoutTransaksiitemInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[]
    notIn?: $Enums.Role[]
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type pelangganCreateWithoutUserInput = {
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
    transaksi?: transaksiCreateNestedManyWithoutPelangganInput
  }

  export type pelangganUncheckedCreateWithoutUserInput = {
    id?: number
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
    transaksi?: transaksiUncheckedCreateNestedManyWithoutPelangganInput
  }

  export type pelangganCreateOrConnectWithoutUserInput = {
    where: pelangganWhereUniqueInput
    create: XOR<pelangganCreateWithoutUserInput, pelangganUncheckedCreateWithoutUserInput>
  }

  export type transaksiCreateWithoutUserInput = {
    kodeTransaksi: string
    totalHarga: number
    tanggal: Date | string
    status: string
    pelanggan: pelangganCreateNestedOneWithoutTransaksiInput
    transaksiitem?: transaksiitemCreateNestedManyWithoutTransaksiInput
  }

  export type transaksiUncheckedCreateWithoutUserInput = {
    id?: number
    kodeTransaksi: string
    pelangganId: number
    totalHarga: number
    tanggal: Date | string
    status: string
    transaksiitem?: transaksiitemUncheckedCreateNestedManyWithoutTransaksiInput
  }

  export type transaksiCreateOrConnectWithoutUserInput = {
    where: transaksiWhereUniqueInput
    create: XOR<transaksiCreateWithoutUserInput, transaksiUncheckedCreateWithoutUserInput>
  }

  export type transaksiCreateManyUserInputEnvelope = {
    data: transaksiCreateManyUserInput | transaksiCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type pelangganUpsertWithoutUserInput = {
    update: XOR<pelangganUpdateWithoutUserInput, pelangganUncheckedUpdateWithoutUserInput>
    create: XOR<pelangganCreateWithoutUserInput, pelangganUncheckedCreateWithoutUserInput>
    where?: pelangganWhereInput
  }

  export type pelangganUpdateToOneWithWhereWithoutUserInput = {
    where?: pelangganWhereInput
    data: XOR<pelangganUpdateWithoutUserInput, pelangganUncheckedUpdateWithoutUserInput>
  }

  export type pelangganUpdateWithoutUserInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksi?: transaksiUpdateManyWithoutPelangganNestedInput
  }

  export type pelangganUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksi?: transaksiUncheckedUpdateManyWithoutPelangganNestedInput
  }

  export type transaksiUpsertWithWhereUniqueWithoutUserInput = {
    where: transaksiWhereUniqueInput
    update: XOR<transaksiUpdateWithoutUserInput, transaksiUncheckedUpdateWithoutUserInput>
    create: XOR<transaksiCreateWithoutUserInput, transaksiUncheckedCreateWithoutUserInput>
  }

  export type transaksiUpdateWithWhereUniqueWithoutUserInput = {
    where: transaksiWhereUniqueInput
    data: XOR<transaksiUpdateWithoutUserInput, transaksiUncheckedUpdateWithoutUserInput>
  }

  export type transaksiUpdateManyWithWhereWithoutUserInput = {
    where: transaksiScalarWhereInput
    data: XOR<transaksiUpdateManyMutationInput, transaksiUncheckedUpdateManyWithoutUserInput>
  }

  export type transaksiScalarWhereInput = {
    AND?: transaksiScalarWhereInput | transaksiScalarWhereInput[]
    OR?: transaksiScalarWhereInput[]
    NOT?: transaksiScalarWhereInput | transaksiScalarWhereInput[]
    id?: IntFilter<"transaksi"> | number
    kodeTransaksi?: StringFilter<"transaksi"> | string
    pelangganId?: IntFilter<"transaksi"> | number
    userId?: IntNullableFilter<"transaksi"> | number | null
    totalHarga?: IntFilter<"transaksi"> | number
    tanggal?: DateTimeFilter<"transaksi"> | Date | string
    status?: StringFilter<"transaksi"> | string
  }

  export type transaksiCreateWithoutPelangganInput = {
    kodeTransaksi: string
    totalHarga: number
    tanggal: Date | string
    status: string
    user?: userCreateNestedOneWithoutTransaksiInput
    transaksiitem?: transaksiitemCreateNestedManyWithoutTransaksiInput
  }

  export type transaksiUncheckedCreateWithoutPelangganInput = {
    id?: number
    kodeTransaksi: string
    userId?: number | null
    totalHarga: number
    tanggal: Date | string
    status: string
    transaksiitem?: transaksiitemUncheckedCreateNestedManyWithoutTransaksiInput
  }

  export type transaksiCreateOrConnectWithoutPelangganInput = {
    where: transaksiWhereUniqueInput
    create: XOR<transaksiCreateWithoutPelangganInput, transaksiUncheckedCreateWithoutPelangganInput>
  }

  export type transaksiCreateManyPelangganInputEnvelope = {
    data: transaksiCreateManyPelangganInput | transaksiCreateManyPelangganInput[]
    skipDuplicates?: boolean
  }

  export type userCreateWithoutPelangganInput = {
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    transaksi?: transaksiCreateNestedManyWithoutUserInput
  }

  export type userUncheckedCreateWithoutPelangganInput = {
    id?: number
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    transaksi?: transaksiUncheckedCreateNestedManyWithoutUserInput
  }

  export type userCreateOrConnectWithoutPelangganInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutPelangganInput, userUncheckedCreateWithoutPelangganInput>
  }

  export type transaksiUpsertWithWhereUniqueWithoutPelangganInput = {
    where: transaksiWhereUniqueInput
    update: XOR<transaksiUpdateWithoutPelangganInput, transaksiUncheckedUpdateWithoutPelangganInput>
    create: XOR<transaksiCreateWithoutPelangganInput, transaksiUncheckedCreateWithoutPelangganInput>
  }

  export type transaksiUpdateWithWhereUniqueWithoutPelangganInput = {
    where: transaksiWhereUniqueInput
    data: XOR<transaksiUpdateWithoutPelangganInput, transaksiUncheckedUpdateWithoutPelangganInput>
  }

  export type transaksiUpdateManyWithWhereWithoutPelangganInput = {
    where: transaksiScalarWhereInput
    data: XOR<transaksiUpdateManyMutationInput, transaksiUncheckedUpdateManyWithoutPelangganInput>
  }

  export type userUpsertWithoutPelangganInput = {
    update: XOR<userUpdateWithoutPelangganInput, userUncheckedUpdateWithoutPelangganInput>
    create: XOR<userCreateWithoutPelangganInput, userUncheckedCreateWithoutPelangganInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutPelangganInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutPelangganInput, userUncheckedUpdateWithoutPelangganInput>
  }

  export type userUpdateWithoutPelangganInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksi?: transaksiUpdateManyWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutPelangganInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    transaksi?: transaksiUncheckedUpdateManyWithoutUserNestedInput
  }

  export type transaksiitemCreateWithoutProdukInput = {
    jumlah: number
    subtotal: number
    transaksi: transaksiCreateNestedOneWithoutTransaksiitemInput
  }

  export type transaksiitemUncheckedCreateWithoutProdukInput = {
    id?: number
    transaksiId: number
    jumlah: number
    subtotal: number
  }

  export type transaksiitemCreateOrConnectWithoutProdukInput = {
    where: transaksiitemWhereUniqueInput
    create: XOR<transaksiitemCreateWithoutProdukInput, transaksiitemUncheckedCreateWithoutProdukInput>
  }

  export type transaksiitemCreateManyProdukInputEnvelope = {
    data: transaksiitemCreateManyProdukInput | transaksiitemCreateManyProdukInput[]
    skipDuplicates?: boolean
  }

  export type transaksiitemUpsertWithWhereUniqueWithoutProdukInput = {
    where: transaksiitemWhereUniqueInput
    update: XOR<transaksiitemUpdateWithoutProdukInput, transaksiitemUncheckedUpdateWithoutProdukInput>
    create: XOR<transaksiitemCreateWithoutProdukInput, transaksiitemUncheckedCreateWithoutProdukInput>
  }

  export type transaksiitemUpdateWithWhereUniqueWithoutProdukInput = {
    where: transaksiitemWhereUniqueInput
    data: XOR<transaksiitemUpdateWithoutProdukInput, transaksiitemUncheckedUpdateWithoutProdukInput>
  }

  export type transaksiitemUpdateManyWithWhereWithoutProdukInput = {
    where: transaksiitemScalarWhereInput
    data: XOR<transaksiitemUpdateManyMutationInput, transaksiitemUncheckedUpdateManyWithoutProdukInput>
  }

  export type transaksiitemScalarWhereInput = {
    AND?: transaksiitemScalarWhereInput | transaksiitemScalarWhereInput[]
    OR?: transaksiitemScalarWhereInput[]
    NOT?: transaksiitemScalarWhereInput | transaksiitemScalarWhereInput[]
    id?: IntFilter<"transaksiitem"> | number
    transaksiId?: IntFilter<"transaksiitem"> | number
    produkId?: IntFilter<"transaksiitem"> | number
    jumlah?: IntFilter<"transaksiitem"> | number
    subtotal?: IntFilter<"transaksiitem"> | number
  }

  export type pelangganCreateWithoutTransaksiInput = {
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
    user?: userCreateNestedOneWithoutPelangganInput
  }

  export type pelangganUncheckedCreateWithoutTransaksiInput = {
    id?: number
    nama: string
    email: string
    telepon: string
    alamat: string
    createdAt: Date | string
    user?: userUncheckedCreateNestedOneWithoutPelangganInput
  }

  export type pelangganCreateOrConnectWithoutTransaksiInput = {
    where: pelangganWhereUniqueInput
    create: XOR<pelangganCreateWithoutTransaksiInput, pelangganUncheckedCreateWithoutTransaksiInput>
  }

  export type userCreateWithoutTransaksiInput = {
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    pelanggan?: pelangganCreateNestedOneWithoutUserInput
  }

  export type userUncheckedCreateWithoutTransaksiInput = {
    id?: number
    nama: string
    email: string
    password: string
    role?: $Enums.Role
    createdAt?: Date | string
    pelangganId?: number | null
  }

  export type userCreateOrConnectWithoutTransaksiInput = {
    where: userWhereUniqueInput
    create: XOR<userCreateWithoutTransaksiInput, userUncheckedCreateWithoutTransaksiInput>
  }

  export type transaksiitemCreateWithoutTransaksiInput = {
    jumlah: number
    subtotal: number
    produk: produkCreateNestedOneWithoutTransaksiitemInput
  }

  export type transaksiitemUncheckedCreateWithoutTransaksiInput = {
    id?: number
    produkId: number
    jumlah: number
    subtotal: number
  }

  export type transaksiitemCreateOrConnectWithoutTransaksiInput = {
    where: transaksiitemWhereUniqueInput
    create: XOR<transaksiitemCreateWithoutTransaksiInput, transaksiitemUncheckedCreateWithoutTransaksiInput>
  }

  export type transaksiitemCreateManyTransaksiInputEnvelope = {
    data: transaksiitemCreateManyTransaksiInput | transaksiitemCreateManyTransaksiInput[]
    skipDuplicates?: boolean
  }

  export type pelangganUpsertWithoutTransaksiInput = {
    update: XOR<pelangganUpdateWithoutTransaksiInput, pelangganUncheckedUpdateWithoutTransaksiInput>
    create: XOR<pelangganCreateWithoutTransaksiInput, pelangganUncheckedCreateWithoutTransaksiInput>
    where?: pelangganWhereInput
  }

  export type pelangganUpdateToOneWithWhereWithoutTransaksiInput = {
    where?: pelangganWhereInput
    data: XOR<pelangganUpdateWithoutTransaksiInput, pelangganUncheckedUpdateWithoutTransaksiInput>
  }

  export type pelangganUpdateWithoutTransaksiInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: userUpdateOneWithoutPelangganNestedInput
  }

  export type pelangganUncheckedUpdateWithoutTransaksiInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    telepon?: StringFieldUpdateOperationsInput | string
    alamat?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: userUncheckedUpdateOneWithoutPelangganNestedInput
  }

  export type userUpsertWithoutTransaksiInput = {
    update: XOR<userUpdateWithoutTransaksiInput, userUncheckedUpdateWithoutTransaksiInput>
    create: XOR<userCreateWithoutTransaksiInput, userUncheckedCreateWithoutTransaksiInput>
    where?: userWhereInput
  }

  export type userUpdateToOneWithWhereWithoutTransaksiInput = {
    where?: userWhereInput
    data: XOR<userUpdateWithoutTransaksiInput, userUncheckedUpdateWithoutTransaksiInput>
  }

  export type userUpdateWithoutTransaksiInput = {
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pelanggan?: pelangganUpdateOneWithoutUserNestedInput
  }

  export type userUncheckedUpdateWithoutTransaksiInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    pelangganId?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type transaksiitemUpsertWithWhereUniqueWithoutTransaksiInput = {
    where: transaksiitemWhereUniqueInput
    update: XOR<transaksiitemUpdateWithoutTransaksiInput, transaksiitemUncheckedUpdateWithoutTransaksiInput>
    create: XOR<transaksiitemCreateWithoutTransaksiInput, transaksiitemUncheckedCreateWithoutTransaksiInput>
  }

  export type transaksiitemUpdateWithWhereUniqueWithoutTransaksiInput = {
    where: transaksiitemWhereUniqueInput
    data: XOR<transaksiitemUpdateWithoutTransaksiInput, transaksiitemUncheckedUpdateWithoutTransaksiInput>
  }

  export type transaksiitemUpdateManyWithWhereWithoutTransaksiInput = {
    where: transaksiitemScalarWhereInput
    data: XOR<transaksiitemUpdateManyMutationInput, transaksiitemUncheckedUpdateManyWithoutTransaksiInput>
  }

  export type produkCreateWithoutTransaksiitemInput = {
    nama: string
    rasa: string
    harga: number
    stok: number
    deskripsi: string
    gambar?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type produkUncheckedCreateWithoutTransaksiitemInput = {
    id?: number
    nama: string
    rasa: string
    harga: number
    stok: number
    deskripsi: string
    gambar?: string | null
    createdAt: Date | string
    updatedAt: Date | string
  }

  export type produkCreateOrConnectWithoutTransaksiitemInput = {
    where: produkWhereUniqueInput
    create: XOR<produkCreateWithoutTransaksiitemInput, produkUncheckedCreateWithoutTransaksiitemInput>
  }

  export type transaksiCreateWithoutTransaksiitemInput = {
    kodeTransaksi: string
    totalHarga: number
    tanggal: Date | string
    status: string
    pelanggan: pelangganCreateNestedOneWithoutTransaksiInput
    user?: userCreateNestedOneWithoutTransaksiInput
  }

  export type transaksiUncheckedCreateWithoutTransaksiitemInput = {
    id?: number
    kodeTransaksi: string
    pelangganId: number
    userId?: number | null
    totalHarga: number
    tanggal: Date | string
    status: string
  }

  export type transaksiCreateOrConnectWithoutTransaksiitemInput = {
    where: transaksiWhereUniqueInput
    create: XOR<transaksiCreateWithoutTransaksiitemInput, transaksiUncheckedCreateWithoutTransaksiitemInput>
  }

  export type produkUpsertWithoutTransaksiitemInput = {
    update: XOR<produkUpdateWithoutTransaksiitemInput, produkUncheckedUpdateWithoutTransaksiitemInput>
    create: XOR<produkCreateWithoutTransaksiitemInput, produkUncheckedCreateWithoutTransaksiitemInput>
    where?: produkWhereInput
  }

  export type produkUpdateToOneWithWhereWithoutTransaksiitemInput = {
    where?: produkWhereInput
    data: XOR<produkUpdateWithoutTransaksiitemInput, produkUncheckedUpdateWithoutTransaksiitemInput>
  }

  export type produkUpdateWithoutTransaksiitemInput = {
    nama?: StringFieldUpdateOperationsInput | string
    rasa?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    stok?: IntFieldUpdateOperationsInput | number
    deskripsi?: StringFieldUpdateOperationsInput | string
    gambar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type produkUncheckedUpdateWithoutTransaksiitemInput = {
    id?: IntFieldUpdateOperationsInput | number
    nama?: StringFieldUpdateOperationsInput | string
    rasa?: StringFieldUpdateOperationsInput | string
    harga?: IntFieldUpdateOperationsInput | number
    stok?: IntFieldUpdateOperationsInput | number
    deskripsi?: StringFieldUpdateOperationsInput | string
    gambar?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type transaksiUpsertWithoutTransaksiitemInput = {
    update: XOR<transaksiUpdateWithoutTransaksiitemInput, transaksiUncheckedUpdateWithoutTransaksiitemInput>
    create: XOR<transaksiCreateWithoutTransaksiitemInput, transaksiUncheckedCreateWithoutTransaksiitemInput>
    where?: transaksiWhereInput
  }

  export type transaksiUpdateToOneWithWhereWithoutTransaksiitemInput = {
    where?: transaksiWhereInput
    data: XOR<transaksiUpdateWithoutTransaksiitemInput, transaksiUncheckedUpdateWithoutTransaksiitemInput>
  }

  export type transaksiUpdateWithoutTransaksiitemInput = {
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    pelanggan?: pelangganUpdateOneRequiredWithoutTransaksiNestedInput
    user?: userUpdateOneWithoutTransaksiNestedInput
  }

  export type transaksiUncheckedUpdateWithoutTransaksiitemInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    pelangganId?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type transaksiCreateManyUserInput = {
    id?: number
    kodeTransaksi: string
    pelangganId: number
    totalHarga: number
    tanggal: Date | string
    status: string
  }

  export type transaksiUpdateWithoutUserInput = {
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    pelanggan?: pelangganUpdateOneRequiredWithoutTransaksiNestedInput
    transaksiitem?: transaksiitemUpdateManyWithoutTransaksiNestedInput
  }

  export type transaksiUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    pelangganId?: IntFieldUpdateOperationsInput | number
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    transaksiitem?: transaksiitemUncheckedUpdateManyWithoutTransaksiNestedInput
  }

  export type transaksiUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    pelangganId?: IntFieldUpdateOperationsInput | number
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type transaksiCreateManyPelangganInput = {
    id?: number
    kodeTransaksi: string
    userId?: number | null
    totalHarga: number
    tanggal: Date | string
    status: string
  }

  export type transaksiUpdateWithoutPelangganInput = {
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    user?: userUpdateOneWithoutTransaksiNestedInput
    transaksiitem?: transaksiitemUpdateManyWithoutTransaksiNestedInput
  }

  export type transaksiUncheckedUpdateWithoutPelangganInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    transaksiitem?: transaksiitemUncheckedUpdateManyWithoutTransaksiNestedInput
  }

  export type transaksiUncheckedUpdateManyWithoutPelangganInput = {
    id?: IntFieldUpdateOperationsInput | number
    kodeTransaksi?: StringFieldUpdateOperationsInput | string
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    totalHarga?: IntFieldUpdateOperationsInput | number
    tanggal?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type transaksiitemCreateManyProdukInput = {
    id?: number
    transaksiId: number
    jumlah: number
    subtotal: number
  }

  export type transaksiitemUpdateWithoutProdukInput = {
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
    transaksi?: transaksiUpdateOneRequiredWithoutTransaksiitemNestedInput
  }

  export type transaksiitemUncheckedUpdateWithoutProdukInput = {
    id?: IntFieldUpdateOperationsInput | number
    transaksiId?: IntFieldUpdateOperationsInput | number
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }

  export type transaksiitemUncheckedUpdateManyWithoutProdukInput = {
    id?: IntFieldUpdateOperationsInput | number
    transaksiId?: IntFieldUpdateOperationsInput | number
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }

  export type transaksiitemCreateManyTransaksiInput = {
    id?: number
    produkId: number
    jumlah: number
    subtotal: number
  }

  export type transaksiitemUpdateWithoutTransaksiInput = {
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
    produk?: produkUpdateOneRequiredWithoutTransaksiitemNestedInput
  }

  export type transaksiitemUncheckedUpdateWithoutTransaksiInput = {
    id?: IntFieldUpdateOperationsInput | number
    produkId?: IntFieldUpdateOperationsInput | number
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }

  export type transaksiitemUncheckedUpdateManyWithoutTransaksiInput = {
    id?: IntFieldUpdateOperationsInput | number
    produkId?: IntFieldUpdateOperationsInput | number
    jumlah?: IntFieldUpdateOperationsInput | number
    subtotal?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}