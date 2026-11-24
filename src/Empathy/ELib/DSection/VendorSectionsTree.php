<?php

declare(strict_types=1);

namespace Empathy\ELib\DSection;

use Empathy\ELib\Storage\SectionItem;
use Empathy\MVC\Model;

/**
 * CMS admin tree that only exposes the current vendor's root and descendants
 * when multi-vendor VendorContext is available and scoping is active.
 *
 * SectionsTree::$section is private, so buildTree reimplements via SectionItem.
 */
class VendorSectionsTree extends SectionsTree
{
    /**
     * @param list<int|string> $order
     * @return array<int, array<string, mixed>>
     */
    #[\Override]
    public function buildTree(int $id, int $is_section, SectionsTree $tree, array $order, bool $asc): array
    {
        if ($is_section !== 0) {
            $section = Model::load(SectionItem::class);
            $nodes = $section->buildTree($id, $tree, $order, $asc);

            $vc = self::vendorContextClass();
            if ($id === 0 && $vc !== null && $vc::shouldScopeByVendor()) {
                $rootId = $vc::cmsRootSectionId();
                if ($rootId < 1) {
                    return [];
                }

                return array_values(array_filter(
                    $nodes,
                    static fn (array $node): bool => (int) ($node['id'] ?? 0) === $rootId
                ));
            }

            return $nodes;
        }

        $dataItem = $tree->getDataItem();
        if ($dataItem === null) {
            return [];
        }

        return $dataItem->buildTree($id, $tree, $order, $asc);
    }

    /**
     * @return class-string|null
     */
    private static function vendorContextClass(): ?string
    {
        try {
            $container = \Empathy\MVC\DI::getContainer();
            if ($container->has('VendorContextClass')) {
                $class = $container->get('VendorContextClass');
                if (is_string($class) && class_exists($class)) {
                    return $class;
                }
            }
        } catch (\Throwable) {
            //
        }
        $default = 'Empathy\\ELib\\Vendor\\VendorContext';

        return class_exists($default) ? $default : null;
    }
}
