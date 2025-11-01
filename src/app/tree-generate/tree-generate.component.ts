import { Component, OnInit } from '@angular/core';


interface TreeNode {
  data: string;
  children?: TreeNode[];
}

@Component({
  selector: 'app-tree-generate',
  templateUrl: './tree-generate.component.html',
  styleUrls: ['./tree-generate.component.scss']
})
export class TreeGenerateComponent implements OnInit {
  //Given data
  tree: { [key: string]: string[] } = {
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"]
  };
  treeData: TreeNode | null = null;

  ngOnInit() {
    this.treeData = this.constructTree("a");
  }

  constructTree(node: string): TreeNode {
    const children = this.tree[node];
    return { 
      data: node, 
      children: children ? children.map(child => this.constructTree(child)) : [] 
    };
  }
}
