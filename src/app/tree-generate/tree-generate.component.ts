import { Component } from '@angular/core';
interface TreeNode {
  data: string;
  children?: TreeNode[];
}
@Component({
  selector: 'app-tree-generate',
  templateUrl: './tree-generate.component.html',
  styleUrls: ['./tree-generate.component.scss']
})
export class TreeGenerateComponent {
  treeData: TreeNode | null = null;
}
