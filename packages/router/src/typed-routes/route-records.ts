import type {
  RouteLocation,
  RouteLocationNormalized,
  RouteLocationNormalizedLoaded,
  RouteLocationRaw,
} from './route-location'
import type { RouteMap, RouteMapGeneric } from './route-map'

/**
 * @internal
 */
export type RouteRecordRedirectOption<
  Name extends RouteRecordNameGeneric = RouteRecordNameGeneric,
> = Name extends keyof RouteMap
  ?
      | RouteLocationRaw<Name>
      | ((
          to: RouteLocation<Name>,
          from: RouteLocationNormalizedLoaded<Name>
        ) => RouteLocationRaw<Name> | string)
  :
      | RouteLocationRaw
      | ((
          to: RouteLocation,
          from: RouteLocationNormalizedLoaded
        ) => RouteLocationRaw | string)

/**
 * Generic version of {@link RouteRecordName}.
 */
export type RouteRecordNameGeneric = string | symbol | undefined

/**
 * Possible values for a route record **after normalization**
 *
 * NOTE: since `RouteRecordName` is a type, it evaluates too early and it's often the generic version {@link RouteRecordNameGeneric}. If you need a typed version of all of the names of routes, use {@link RouteMap | `keyof RouteMap`}
 */
export type RouteRecordName = RouteMapGeneric extends RouteMap
  ? RouteRecordNameGeneric
  : keyof RouteMap

/**
 * @internal
 */
export type _RouteRecordProps<Name extends keyof RouteMap = keyof RouteMap> =
  | boolean
  | Record<string, any>
  | ((to: RouteLocationNormalized<Name>) => Record<string, any>)
