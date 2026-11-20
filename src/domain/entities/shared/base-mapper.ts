export interface IMapper<T, U> {
  mapFrom(param: T): U;
  mapTo(param: U): T;
}

export abstract class BaseMapper<I, O> {
  abstract mapFrom(param: I): O;
  abstract mapTo(param: O): I;
}
